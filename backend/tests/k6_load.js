import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 20 },
    { duration: '45s', target: 60 },
    { duration: '45s', target: 120 },
    { duration: '20s', target: 0 },
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'],
    http_req_failed: ['rate<0.01'],
  },
};

const params = {
  headers: {

    'Cookie': '',
    // 'Authorization': 'Bearer PASTE_YOUR_TOKEN_HERE',
  },
};

export default function () {

  const res = http.get('https://everytube.zennin.tech/api/v1/videos', params);
  check(res, {
    'status is 200 (passed auth + DB)': (r) => r.status === 200,
  });
  sleep(1);
}
