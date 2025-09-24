function handleEnter() {
    // 添加按鈕點擊動畫效果
    const button = document.querySelector('.enter-btn');
    button.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
        button.style.transform = 'scale(1)';
    }, 150);
    
    // 這裡可以添加進入網站後的邏輯
    // 例如：跳轉到其他頁面或顯示更多內容
    console.log('用戶點擊了 Enter 按鈕');
    
    // 示例：顯示歡迎訊息
    alert('歡迎進入網站！');
    
    // 或者可以跳轉到其他頁面：
    // window.location.href = 'main.html';
}

// 添加鍵盤事件監聽，按 Enter 鍵也可以觸發按鈕
document.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        handleEnter();
    }
});

// 頁面載入完成後的動畫效果
window.addEventListener('load', function() {
    const container = document.querySelector('.container');
    container.style.opacity = '0';
    container.style.transform = 'translateY(30px)';
    
    setTimeout(() => {
        container.style.transition = 'all 0.8s ease';
        container.style.opacity = '1';
        container.style.transform = 'translateY(0)';
    }, 100);
});
