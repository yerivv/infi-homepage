console.log('page function js');

const visualAni = () => {
    const circle1 = document.querySelector('.c1');
    const circle2 = document.querySelector('.c2');
    const circle3 = document.querySelector('.c3');
    const circle4 = document.querySelector('.c4');
    const circle5 = document.querySelector('.c5');
    const keyframes = [
        { transform: 'translateY(-5px)', opacity: 1},
        { transform: 'translateY(5px)', opacity: 0.5 }
    ];
    const keyframes2 = [
        { transform: 'translateY(5px)', opacity: 0.5},
        { transform: 'translateY(0)', opacity: 1 }
    ];
    const keyframes3 = [
        { transform: 'scale(1)', opacity: 1},
        { transform: 'scale(1.2)', opacity: 1 }
    ];
    const options = {
        duration: 1000,
        easing: 'linear',
        fill: 'forwards',
        iterations: Infinity,
        direction: 'alternate'
    };
    const options2 = {
        duration: 1500,
        easing: 'linear',
        fill: 'forwards',
        iterations: Infinity,
        direction: 'alternate'
    };
    const options3 = {
        duration: 2500,
        easing: 'linear',
        fill: 'forwards',
        iterations: Infinity,
        direction: 'alternate'
    };

    circle1.animate(keyframes, options);
    circle5.animate(keyframes, options);
    circle2.animate(keyframes2, options2);
    circle4.animate(keyframes2, options2);
    circle3.animate(keyframes3, options);
}

function Marquee(selector, speed, reverse) {
    const parentSelector = document.querySelector(selector); // 클래스명을 인자로 받은 매개변수
    const clone = parentSelector.innerHTML; // 해당 클래스 엘리먼트의 html 값을 clone으로 선언
    const firstElement = parentSelector.firstElementChild;
    let i = 0;
    // console.log(firstElement);
    parentSelector.insertAdjacentHTML('beforeend', clone);
    parentSelector.insertAdjacentHTML('beforeend', clone);
    
    if (reverse) parentSelector.classList.add('reverse');
    
    const moveItem = () => {
        if (reverse) {
            firstElement.style.marginRight = `-${i}px`;
        } else {
            firstElement.style.marginLeft = `-${i}px`;
        }
        if (i > firstElement.clientWidth) i = 0;
        i += speed;
        requestAnimationFrame(moveItem);

        console.log('1')
    }
    requestAnimationFrame(moveItem); // 움직임을 계속해서 주기 위해 requestAnimationFrame 사용
}

document.addEventListener('DOMContentLoaded', () => {
    // Marquee('.marquee.t1', 2, false);
    // Marquee('.marquee.t2', 3, true);
    // Marquee('.marquee.t3', 2, false);
    //visualAni();

    document.documentElement.classList.add('ready');
});