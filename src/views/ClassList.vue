<script setup>
import { ref, onMounted } from 'vue'
import request from '@/utils/request'

// ref 里的数据变化时，Vue 会自动更新页面。
// 在函数里用 .value 读写，模板里直接用变量名。
const classes = ref([])          // 班级表格的数据，数组里每一项代表一个班的统计结果
const loading = ref(false)       // 正在请求数据时为 true，卡片上会显示加载动画
const loadFailed = ref(false)    // 加载失败时为 true，页面会显示错误提示和重试按钮
const dialogVisible = ref(false) // 控制详情弹窗的开关，true 表示打开
const selectedClass = ref(null)  // 保存点击 View 的那一行，刚进页面时还没选班级

// 柱状图下方的分数段标签，顺序和 counts 数组一一对应
const ranges = ['0–<60', '60–<70', '70–<80', '80–<90', '90–100']

// 后端一次返回所有班级的统计结果，data 数组里的每个对象就是表格的一行
async function loadClasses() {
  loading.value = true
  loadFailed.value = false
  try {
    const res = await request.get('/classes')
    if (res.data.code !== 200) throw new Error(res.data.msg)
    classes.value = res.data.data
  } catch {
    loadFailed.value = true
  } finally {
    // 请求成功或失败都要关掉加载动画
    loading.value = false
  }
}

// 点击 View 时，row 就是当前行的统计结果，直接拿来显示详情即可
function handleView(row) {
  selectedClass.value = row
  dialogVisible.value = true
}

// Vue 把页面挂载好后，自动调用一次 loadClasses
onMounted(loadClasses)
</script>

<template>
  <el-card v-loading="loading">
    <template #header><strong>Classes</strong></template>
    <div v-if="loadFailed">
      Unable to load classes.
      <el-button link type="primary" @click="loadClasses">Retry</el-button>
    </div>
    <el-table v-else :data="classes" border empty-text="No classes found">
      <el-table-column label="Class">
        <template #default="{ row }">Class {{ row.id }}</template>
      </el-table-column>
      <el-table-column prop="total_students" label="Students" align="center" />
      <el-table-column label="Average Score" align="center">
        <template #default="{ row }">{{ row.avg ?? '—' }}</template>
      </el-table-column>
      <el-table-column label="Pass Rate" align="center">
        <template #default="{ row }">{{ row.passRate == null ? '—' : row.passRate + '%' }}</template>
      </el-table-column>
      <el-table-column label="Actions" align="center">
        <template #default="{ row }">
          <el-button type="primary" @click="handleView(row)">View</el-button>
        </template>
      </el-table-column>
    </el-table>
  </el-card>

  <el-dialog v-model="dialogVisible" :title="'Class ' + selectedClass?.classId"
             width="min(800px, 92%)" align-center>
    <div v-if="selectedClass">
      <div class="stats">
        <div>Students<strong>{{ selectedClass.total_students }}</strong></div>
        <div>Average Score<strong>{{ selectedClass.avg ?? '—' }}</strong></div>
        <div>Highest Score<strong>{{ selectedClass.highest ?? '—' }}</strong></div>
        <div>Lowest Score<strong>{{ selectedClass.lowest ?? '—' }}</strong></div>
      </div>

      <h3>Score Distribution</h3>
      <div v-if="selectedClass.total_students>0" class="chart">
        <!-- 每个分数段画一根柱子，最高的柱子占图表高度的 80%，上方留出写人数的空间 -->
        <div v-for="(count, index) in selectedClass.scoreRank" :key="index" class="column">
          <strong>{{ count }}</strong>
          <div class="bar" :style="{ height: count / Math.max(...selectedClass.scoreRank) * 80 + '%' }"></div>
          <span>{{ ranges[index] }}</span>
        </div>
      </div>
      <el-empty v-else description="No scores recorded" />
    </div>
    <template #footer>
      <el-button @click="dialogVisible = false">Close</el-button>
    </template>
  </el-dialog>
</template>

<style scoped>
.stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(125px, 1fr));
  gap: 16px;
  padding: 20px;
  background: #f5f7fa;
  border-radius: 8px;
  text-align: center;
}

.stats strong {
  display: block;
  margin-top: 6px;
  font-size: 24px;
  color: #303133;
}

h3 {
  margin: 28px 0 12px;
  color: #303133;
}

.chart {
  display: flex;
  height: clamp(150px, 32vh, 300px);
  border-bottom: 1px solid #dcdfe6;
  margin-bottom: 32px;
}

.column {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  position: relative;
}

.bar {
  width: 55%;
  max-width: 72px;
  margin-top: 6px;
  background: #409eff;
  border-radius: 5px 5px 0 0;
}

.column span {
  position: absolute;
  top: calc(100% + 8px);
  font-size: clamp(11px, 2vw, 14px);
}
</style>
