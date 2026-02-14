import http from "k6/http";
import { sleep } from "k6";

export const options = { vus: 10, duration: "20s" };

export default function () {
  http.post(__ENV.TARGET_URL);
  sleep(1);
}








