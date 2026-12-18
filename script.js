function createTable() {
    //Write your code here
	const rn = prompt('Input number of rows')
	const cn = prompt('Input number of columns')
	if(rn < 1 || cn < 1){
		return alert('Negative Values')
	}
	const table = document.getElementById('myTable')
	for(let i = 0; i < rn; i++){
		let row = document.createElement('tr')
		for(let j = 0; j < cn; j++){
			let column = document.createElement('td')
			column.textContent = `Row-${i} Column-${j}`

			row.appendChild(column)
		}
		table.appendChild(row)
	}
}
