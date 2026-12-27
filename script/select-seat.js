

function createSeat(row, col){
  const left  = document.createElement("div")
  left.classList.add("seat-l")
  const right  = document.createElement("div")
  right.classList.add("seat-r")
  const seats  = document.querySelector("div.seat")
  seats.classList.add("seat")
  const seatEach = col/2
  
  for (let x = 0; x < row; x++) {
    let seatCode = String.fromCharCode(65+x).toUpperCase()
    for (let i = 0; i < col; i++) {
      const seat = document.createElement("button")
      const rowCode = document.createElement("p")
      rowCode.textContent = seatCode
      seat.classList.add("avail")
      seat.textContent = i+1
      seat.setAttribute("id", `${seatCode+(i+1)}`)
      if (i < seatEach) {
        if(i == 0){
          left.append(rowCode)
          
        }
        left.append(seat)
        console.log(left)
      }else{
        right.append(seat)
      }
    }
  }
  seats.append(left,right)

}
createSeat(6,10)