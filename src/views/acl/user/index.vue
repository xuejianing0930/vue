<template>
  <vxe-grid v-bind="gridOptions">
    <template v-slot:rate_slot="{ row }">
      <span v-if="row.rate && row.rate.length > 0" class="showDetail" @click="showDetail(row)">详情</span>
      <span v-else>{{ row.rate }}</span>
    </template>
  </vxe-grid>
</template>

<script>


// 假设 data 是一个二维数组
const data = [
  [{ funcode: 'B1' }, { funcode: 'A1' }],
  [{ funcode: 'C1' }, { funcode: 'D1' }],
  [{ funcode: '1f1' }, { funcode: 'z1' }],
  [{ funcode: 'z3' }, { funcode: 'x3' }],
  [{ funcode: 'Z3' }, { funcode: 'X3' }],
  [{ funcode: '.' }, { funcode: '1' }]
];

// 扁平化并排序
const sortedData = data.flat().sort((a, b) => {
  if (!a.funcode) return 1; // 如果 a 没有 funcode，排在后面
  if (!b.funcode) return -1; // 如果 b 没有 funcode，排在前面
  return a.funcode.localeCompare(b.funcode);
});

console.log(sortedData);




import { ref, onMounted } from 'vue'
import { ElMessageBox } from 'element-plus'
export default {
  setup() {
    const data = ref([
      {
        id: 1,
        rate: [
          {
            date: 20205,
            rate: 0.01
          }
        ]
      },
      {
        id: 2,
        rate: 0.02
      }
    ])

    const gridOptions = ref({
      columns: [
        {
          field: 'id',
          title: 'ID'
        },
        {
          field: 'rate',
          title: 'Rate',
          slots: {
            default: 'rate_slot'
          }
        }
      ],
      data: []
    })

    const showDetail = (row) => {
      if (row.rate && row.rate.length > 0) {
        ElMessageBox.alert(row.rate)
      }
    }

    onMounted(() => {
      gridOptions.value.data = data.value
    })

    return {
      gridOptions,
      showDetail
    }
  }
}
</script>

<style scoped>
.showDetail {
  cursor: pointer;
  color: red;
}
</style>
