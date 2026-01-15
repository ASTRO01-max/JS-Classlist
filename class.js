let btn_add = document.querySelector('.btn__add')
let faSolid = document.querySelector(".fa-solid")

btn_add.addEventListener('click', function () {
    if (!document.body.classList.contains('dark-mode')) {
        document.body.classList.add('dark-mode')
        btn_add.classList.add('dark-mode')
        faSolid.classList.remove('fa-moon')
        faSolid.classList.add('fa-sun')

    } else {
        document.body.classList.remove('dark-mode')
        btn_add.classList.remove('dark-mode')
        faSolid.classList.remove('fa-sun')
        faSolid.classList.add('fa-moon')
    }
})
