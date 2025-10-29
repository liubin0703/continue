import { constants, getTimestamp } from "../../deploy/constants.js";


export async function getHeaders() {
  return {
    key: constants.c,
    timestamp: getTimestamp(),
    v: "1",
    extensionVersion: "0.0.0",
    os: "Unknown",
    uniqueId: "None",
  };
}
