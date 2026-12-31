const selected = []
const msg = document.createElement("p")
const noSeat = document.getElementById("msg-seat")
if(selected.length == 0){
  msg.textContent = "No seat selected"
  noSeat.append(msg)
}

function createSeat(row, col){
  const taken = ["A5","A6"]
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
      }else{
        right.append(seat)
      }
    }
  }
  seats.append(left,right)
  taken.forEach((val)=>{
    const seatId = document.getElementById(val)
    if(seatId){
      seatId.setAttribute("class","taken")
      seatId.textContent = "x"
    }
  })
}

function seatEvent(){
  const seats = document.querySelectorAll("div.seat>div>button")
  const seatQ = document.getElementById("seat-quantity")
  const seatP = document.getElementById("seat-bill")
  const seatT = document.getElementById("seat-total")
  const seatD = document.getElementById("seat-disc")
  seats.forEach((btn)=>{
    btn.addEventListener("click",function (event){
      const seat = event.target.getAttribute("id")
      const choosedSeat = selected.find(item=>item === seat)
      if(choosedSeat){
        selected.splice(selected.indexOf(choosedSeat),1)
        document.getElementById(seat).setAttribute("class","avail")
        console.log(selected)
      }else{
        selected.push(seat)
        document.getElementById(seat).setAttribute("class","selected")
        console.log(selected)
      }
      if(selected.length == 0){
        noSeat.classList.remove("sltd-seat")
        noSeat.replaceChildren()
        msg.textContent = "No seat selected"
        noSeat.append(msg)
      }else{
        noSeat.replaceChildren()
        noSeat.classList.add("sltd-seat")
        selected.forEach((seat)=>{
          const p = document.createElement("p")
          p.textContent = seat
          noSeat.append(p)
        }) 
      }
      const harga = selected.length*40000
      const total = harga-parseInt(seatD.textContent)
      seatQ.textContent = selected.length
      seatP.textContent = harga.toLocaleString('id-ID')
      seatT.textContent = total.toLocaleString('id-ID')
    })
  })
}



createSeat(6,10)
seatEvent()