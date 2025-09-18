console.log('layout');


const headerInit = () => {
    const header = document.getElementById('header');
    if (!header) {
        console.error('header 요소를 찾을 수 없습니다.');
        return;
    }

    let visualHeight = document.querySelector('.visual').offsetHeight - header.offsetHeight;
    window.addEventListener('scroll', () => {
        let windowTop = window.scrollY;
        if (windowTop >= visualHeight) {
            header.classList.add("scroll");
        } else {
            header.classList.remove("scroll");
        }
    })
}

const navInit = () => {
    const navi = document.getElementById('navigation');
    const menus = navi.querySelectorAll('li');
    const header = document.getElementById('header');

    menus.forEach(menu => {
        const btn = menu.querySelector('span');
        const targetId = btn.dataset.target;
        const targetElement = document.getElementById(targetId);

        if(!targetElement) return;

        //console.log(targetElement);

        btn.addEventListener("click", function (e) {
            e.preventDefault(); // 기본 앵커 점프 막기
            const offset = targetId === 'app' ? '0' : header.offsetHeight; // header 높이
            const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY;
            const finalPosition = targetPosition - offset;

            window.scrollTo({
                top: finalPosition,
                behavior: "smooth",
            });
            menus.forEach((m) => m.classList.remove("active"));
            menu.classList.add("active");
        });
    })
}

document.addEventListener('DOMContentLoaded', () => {
    headerInit();
    navInit();
});