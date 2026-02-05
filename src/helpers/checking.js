import Hex from 'crypto-js/enc-hex.js'
import hmacSHA256 from 'crypto-js/hmac-sha256.js'

export const checkHash = (response, key) => {
    const answer = response['kr-answer'];

    const calculateHash = Hex.stringify(hmacSHA256(answer, key))

    return calculateHash == response["kr-hash"];
}