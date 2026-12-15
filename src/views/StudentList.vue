<script setup>
import { ref, computed, nextTick } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

// ===== 数据 =====
// 学生数据直接写在这里（刷新页面会恢复成这几条）
const students = ref([
  { id: 1, studentId: 'S2026001', name: 'Alice Smith', sex: 'Female', age: 18, className: 'Class 1' },
  { id: 2, studentId: 'S2026002', name: 'Bob Johnson', sex: 'Male', age: 19, className: 'Class 2' },
  { id: 3, studentId: 'S2026003', name: 'Cathy Brown', sex: 'Female', age: 20, className: 'Class 3' },
  { id: 4, studentId: 'S2026004', name: 'David Lee', sex: 'Male', age: 21, className: 'Class 1' },
  { id: 5, studentId: 'S2026005', name: 'Emma Wang', sex: 'Female', age: 22, className: 'Class 2' },
  { id: 6, studentId: 'S2026006', name: 'Frank Zhang', sex: 'Male', age: 18, className: 'Class 3' },
  { id: 7, studentId: 'S2026007', name: 'Grace Smith', sex: 'Female', age: 19, className: 'Class 1' },
  { id: 8, studentId: 'S2026008', name: 'Henry Johnson', sex: 'Male', age: 20, className: 'Class 2' }
])

// ----- 搜索 -----
const keyword = ref('')      // 输入框里打的字
const searchName = ref('')   // 点了 Search 之后，真正拿去过滤的名字

// ----- 分页 -----
const currentPage = ref(1)   // 当前第几页
const pageSize = 5           // 每页几条

// computed：根据别的数据“算”出来的数据，别的数据一变，它自动重新算
// 第一步：按名字过滤
const filteredList = computed(() => {
  return students.value.filter(s => s.name.toLowerCase().includes(searchName.value.toLowerCase()))
})

// 第二步：从过滤结果里切出当前这一页（比如第 2 页就是第 5~9 条）
const pageList = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  return filteredList.value.slice(start, start + pageSize)
})

// ----- 弹窗 -----
const dialogVisible = ref(false)   // 弹窗开没开
const dialogTitle = ref('')
const form = ref({})               // 正在编辑的那个人（复印件）
const formRef = ref()

const rules = {
  studentId: [{ required: true, message: 'Please enter the student ID', trigger: 'blur' }],
  name: [
    { required: true, message: 'Please enter the name', trigger: 'blur' },
    { min: 2, max: 50, message: '2 to 50 characters', trigger: 'blur' }
  ],
  sex: [{ required: true, message: 'Please select the sex', trigger: 'change' }],
  className: [{ required: true, message: 'Please enter the class', trigger: 'blur' }]
}

// ===== 函数 =====
// 点“Search”
function handleSearch() {
  searchName.value = keyword.value
  currentPage.value = 1          // 搜索后回到第一页
}

// 点“Reset”
function handleReset() {
  keyword.value = ''
  handleSearch()
}

// 点“Add Student”：放一张空白表，打开弹窗
async function handleAdd() {
  form.value = { studentId: '', name: '', sex: '', age: 18, className: '' }   // 没有 id
  dialogTitle.value = 'Add Student'
  dialogVisible.value = true
  await nextTick()                    // 等弹窗画好，再清掉上次留下的红字
  formRef.value?.clearValidate()
}

// 点“Edit”：复制这一行，打开弹窗
async function handleEdit(row) {
  form.value = { ...row }
  dialogTitle.value = 'Edit Student'
  dialogVisible.value = true
  await nextTick()
  formRef.value?.clearValidate()
}

// 点“Save”
async function handleSave() {
  try {
    await formRef.value.validate()
  } catch {
    return
  }

  if (form.value.id) {
    // 编辑：按 id 找到原来那条，换掉
    const i = students.value.findIndex(s => s.id === form.value.id)
    students.value[i] = { ...form.value }
    ElMessage.success('Updated successfully')
  } else {
    // 新增：算一个新 id，加到数组末尾
    const newId = Math.max(0, ...students.value.map(s => s.id)) + 1
    students.value.push({ ...form.value, id: newId })
    ElMessage.success('Created successfully')
  }
  dialogVisible.value = false
}

// 点“Delete”：确认后，留下 id 不一样的
async function handleDelete(row) {
  try {
    await ElMessageBox.confirm(`Delete this student? (${row.name})`, 'Confirm', {
      type: 'warning',
      confirmButtonText: 'Yes',
      cancelButtonText: 'No'
    })
  } catch {
    return      // 点了 No 或叉，直接结束，不删
  }

  students.value = students.value.filter(s => s.id !== row.id)
  ElMessage.success('Deleted successfully')

  // 如果把最后一页删空了，就退回上一页
  if (pageList.value.length === 0 && currentPage.value > 1) {
    currentPage.value--
  }
}
</script>

<template>
  <el-card>
    <!-- 第一块：按钮和搜索 -->
    <div style="margin-bottom: 16px">
      <el-button type="primary" @click="handleAdd">Add Student</el-button>
      <el-input v-model="keyword" placeholder="Search by name" style="width: 240px; margin-left: 20px" />
      <el-button type="primary" plain @click="handleSearch">Search</el-button>
      <el-button @click="handleReset">Reset</el-button>
    </div>

    <!-- 第二块：表格，显示的是“当前这一页”的数据 -->
    <el-table :data="pageList" border>
      <el-table-column prop="studentId" label="Student ID" />
      <el-table-column prop="name" label="Name" />
      <el-table-column prop="sex" label="Sex" width="100" />
      <el-table-column prop="age" label="Age" width="80" />
      <el-table-column prop="className" label="Class" />
      <el-table-column label="Actions" width="180">
        <template #default="scope">
          <el-button type="primary" size="small" @click="handleEdit(scope.row)">Edit</el-button>
          <el-button type="danger" size="small" @click="handleDelete(scope.row)">Delete</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 第三块：分页条，total 是过滤后一共多少条 -->
    <el-pagination
      v-model:current-page="currentPage"
      :page-size="pageSize"
      :total="filteredList.length"
      layout="total, prev, pager, next"
      background
      style="margin-top: 16px"
    />
  </el-card>

  <!-- 第四块：新增/编辑共用的弹窗 -->
  <el-dialog v-model="dialogVisible" :title="dialogTitle" width="450px">
    <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
      <el-form-item label="Student ID" prop="studentId">
        <el-input v-model="form.studentId" placeholder="e.g. S2026009" />
      </el-form-item>
      <el-form-item label="Name" prop="name">
        <el-input v-model="form.name" />
      </el-form-item>
      <el-form-item label="Sex" prop="sex">
        <el-radio-group v-model="form.sex">
          <el-radio value="Male">Male</el-radio>
          <el-radio value="Female">Female</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="Age">
        <el-input-number v-model="form.age" :min="6" :max="100" />
      </el-form-item>
      <el-form-item label="Class" prop="className">
        <el-input v-model="form.className" placeholder="e.g. Class 1" />
      </el-form-item>
    </el-form>

    <template #footer>
      <el-button @click="dialogVisible = false">Cancel</el-button>
      <el-button type="primary" @click="handleSave">Save</el-button>
    </template>
  </el-dialog>
</template>
