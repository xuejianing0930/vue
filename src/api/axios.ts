import request from '@/utils/request';

export function getUserList(params:any) {
  return request({
    url: '/scenic/index',
    method: 'get',
    params, // GET 请求参数
  });
}

