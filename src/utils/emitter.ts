import mitt from "mitt";
import { Plugin } from 'vue';

const emitter = mitt()

emitter.on('test1', () => {
    // console.log('test1 调用了上');
})


emitter.on('test2', () => {
    // console.log('test2 调用了上');
})


setInterval(() => {
    emitter.emit('test1')
    emitter.emit('test2')
}, 1000);
setTimeout(() => {
    // 结束 test1
    // emitter.off('test1')、
    // 全部清楚
    // emitter.all.clear()


}, 3000);
export default emitter