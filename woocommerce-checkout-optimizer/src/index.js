// WooCommerce Checkout Optimizer — core logic
function orderBumpTotal(a,b,c,d) {
  const plans=a,bookings=a,start=b,end=c,amount=a,rate=b,current=a,previous=b,items=a,monthly=a,discount=b,subtotal=a,done=a,goal=b,price=a,compare=b,stock=a,total=a,bump=b,bumpPrice=c,position=a,attempts=a,fg=a,bg=b,success=a,total2=b,logoWidth=a,page=b,perPage=c,email=a,messageCount=a,hasEmail=b,title=a,desc=b,width=a,height=b,basic=a,allowances=b,deductions=c,count=a,limit=b,words=a;
  return bump? total+bumpPrice : total;
}
module.exports = { orderBumpTotal };
