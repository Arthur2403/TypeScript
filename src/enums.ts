const StatusClass = {
    Pending: 'Pending',
    Shipped: 'Shipped',
    Delivered: 'Delivered',
    Canceled: "Canceled",
} as const

type status = (typeof StatusClass)[keyof typeof StatusClass]

function checkStatus(status: status){
    switch(status){
        case 'Pending': 
          console.log('Your package is pending')
          break
        case 'Shipped': 
          console.log('Your package is shipped')
          break
        case 'Delivered': 
          console.log('Your package is delivered')
          break
        case 'Canceled': 
          console.log('Your package is canceled')
          break
    }
}