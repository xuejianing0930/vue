<template>
  <div class="box1">
    <div class="title">
      <p>男女比例</p>
      <img src="../images/dataScreen-title.png" alt="" />
    </div>

    <div class="sex">
      <div class="man">
        <img src="../images/man.png" alt="" />
      </div>
      <div class="women">
        <img src="../images/woman.png" alt="" />
      </div>
    </div>
    <div class="rate">
      <div>男生50%</div>
      <div>女生50%</div>
    </div>
    <div class="charts" ref="charts"></div>
  </div>
</template>

<script setup lang="ts">
import * as echarts from "echarts";
import { onMounted, ref } from "vue";

let charts = ref();

onMounted(() => {
  let mycharts = echarts.init(charts.value);

  mycharts.setOption({
    title: {
      text: "男女比例",
      textStyle: {
        color: "skyblue",
      },

      left: "40%",
    },
    xAxis: {
      show: false,
      min: 0,
      max: 100,
    },
    yAxis: {
      show: false,
      type: "category",
    },
    series: [
      {
        data: [58],
        type: "bar",
        barWidth: "20px",
        z: 100,
        itemStyle: {
          color: "blue",
          borderRadius: 20,
        },
      },
      {
        data: [100],
        type: "bar",
        barWidth: "20px",
        barGap: "-100%",
        itemStyle: {
          color: "pink",
          borderRadius: 20,
        },
      },
    ],
    grid: {
      left: 0,
      top: 0,
      rght: 0,
      bottom: 0,
    },
  });
});
</script>

<style scoped lang="scss">
.box1 {
  width: 100%;
  height: 100%;
  background: url(../images/dataScreen-main-cb.png) no-repeat;
  background-size: 100% 100%;
  margin: 20px 0;
}
.title {
  color: white;
  font-size: 20px;
}
.sex {
  display: flex;
  justify-content: center;
  .man {
    margin: 20px;
    background: url(../images/man-bg.png) no-repeat;
    width: 111px;
    height: 115px;
    display: flex;
    justify-content: center;
    background-size: 100% 100%;
    align-items: center;
  }
  .women {
    margin: 20px;
    background: url(../images/woman-bg.png) no-repeat;
    width: 111px;
    height: 115px;
    display: flex;
    justify-content: center;
    align-items: center;
    background-size: 100% 100%;
  }
}

.rate {
  display: flex;
  justify-content: space-between;
  color: white;
}
.charts {
  height: 100px;
}
</style>
