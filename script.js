document.addEventListener('DOMContentLoaded', function() {
    const featureCards = document.querySelectorAll('.feature-card');
    const featureButtons = document.querySelectorAll('.feature-btn');

    // 为每个功能卡片添加点击事件
    featureCards.forEach(card => {
        card.addEventListener('click', function() {
            const feature = this.dataset.feature;
            handleFeatureClick(feature);
        });
    });

    // 为每个功能按钮添加点击事件
    featureButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation(); // 防止事件冒泡
            const card = this.closest('.feature-card');
            const feature = card.dataset.feature;
            handleFeatureClick(feature);
        });
    });

    // 处理功能点击事件
    function handleFeatureClick(feature) {
        switch(feature) {
            case 'compress':
                alert('图片压缩功能即将开放，敬请期待！');
                // 后续可以跳转到压缩页面
                // window.location.href = 'compress.html';
                break;
            case 'remove-bg':
                alert('抠图去背景功能即将开放，敬请期待！');
                // 后续可以跳转到抠图页面
                // window.location.href = 'remove-bg.html';
                break;
            case 'recognition':
                alert('图片识别功能即将开放，敬请期待！');
                // 后续可以跳转到识别页面
                // window.location.href = 'recognition.html';
                break;
            case 'ai-generate':
                alert('AI生图功能即将开放，敬请期待！');
                // 后续可以跳转到生图页面
                // window.location.href = 'ai-generate.html';
                break;
            default:
                console.log('未知功能:', feature);
        }
    }

    // 添加页面加载动画
    const cards = document.querySelectorAll('.feature-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';

        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 150);
    });

    // 添加标题动画
    const title = document.querySelector('.header h1');
    const subtitle = document.querySelector('.subtitle');

    title.style.opacity = '0';
    title.style.transform = 'translateY(-30px)';
    subtitle.style.opacity = '0';
    subtitle.style.transform = 'translateY(-20px)';

    setTimeout(() => {
        title.style.transition = 'all 0.8s ease';
        title.style.opacity = '1';
        title.style.transform = 'translateY(0)';
    }, 200);

    setTimeout(() => {
        subtitle.style.transition = 'all 0.8s ease';
        subtitle.style.opacity = '1';
        subtitle.style.transform = 'translateY(0)';
    }, 400);
});