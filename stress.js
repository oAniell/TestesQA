import http from 'k6/http';
import { check, sleep } from 'k6';
//check verifica o estado da req
//sleep segura a req conforme tempo informado

export const options = {
  stages: [
    { duration: '60s', target: 200 }, // 60 seconds to ramp up to 200 users
    { duration: '4m', target: 200 }, // stay at 200 users for 4 min
    { duration: '30s', target: 0 }, // 60 seconds to ramp down to 0 users
  ],
};

export default function () {
  const res = http.get('http://localhost/'); //guarda a resposta da req na variavel
  check(res, { 'status was 200': (r) => r.status == 200 }); // verifica se o status da resposta é 200 = OK
  sleep(1);
}