let timeTag = document.createElement('div')
timeTag.dataset.testid = "test-user-time";
setInterval(()=>{
    let date = new Date();
    let hours = date.getHours().toLocaleString();
let minutes = date.getMinutes().toLocaleString();
let seconds = date.getSeconds().toLocaleString();
timeTag.textContent = `Current time: ${hours}:${minutes}:${seconds}`;
}, 1000)
const userInfo = document.querySelector(".user_info")
userInfo.appendChild(timeTag)




