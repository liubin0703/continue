import { constants, getTimestamp } from "../../deploy/constants.js";


/**
 * Builds a headers object for deployment requests.
 *
 * @returns An object containing: `key` (from `constants.c`), `timestamp` (current timestamp from `getTimestamp()`), `v` (`"1"`), `extensionVersion` (`"0.0.0"`), `os` (`"Unknown"`), and `uniqueId` (`"None"`).
 */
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