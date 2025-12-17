let tableNumber = document.getElementById('tableNumber')
let uptoNumber = document.getElementById('uptoNumber')
let btn = document.querySelector('.btn')
let result = document.getElementById('result')
let arr = []

btn.addEventListener('click', () => {
    if (!tableNumber.value) {
        result.style.color = 'red'
        result.style.fontSize = '30px'
        return result.textContent = 'Enter a table Number'
    }
    if (!uptoNumber.value) {
        result.style.color = 'red'
        result.style.fontSize = '30px'
        return result.textContent = 'Enter a upto Number'
    }
    if (tableNumber.value == 0 || uptoNumber.value == 0) {
        result.style.color = 'red'
        result.style.fontSize = '30px'
        return result.textContent = 'Enter a greater than 0'
    }
    if (tableNumber.value && uptoNumber.value) {
        result.innerHTML = ''
        result.style.fontSize = '15px'
        result.style.color = 'white'
        for (let i = 1; i <= uptoNumber.value; i++) {
            let row = document.createElement('div');
            row.classList.add('table-row');
            row.textContent = `${tableNumber.value} × ${i} = ${tableNumber.value * i}`;
            result.appendChild(row);
        }

    }
})

