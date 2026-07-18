export const otpGenerator = () => {
    const otp = Array.from({length: 6}, () => Math.floor(Math.random() * 9)).join("")
    const otpTime = Date.now() + 180000
    return { otp, otpTime }
}