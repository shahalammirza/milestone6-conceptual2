import React from 'react';
import { toast } from 'react-toastify';

const Cart = ({carts, setCarts}) => {
    
    const totalPrice = carts.reduce((sum, item) => sum + item.price, 0)

    const handlePayment = ()=>{
        setCarts([])
        toast.success("Payment successfully")
    }

    const handleCartDelete = (cart)=>{
        const cartDelete = carts.filter((c)=> c.id !== cart.id);
        setCarts(cartDelete)
        toast.error("Item is deleted form cart")
    }
    return (
        <div className='max-w-6/12 mx-auto'>
            <h2 className='text-center text-2xl font-bold mb-5'>Your Carts</h2>
            {
                carts.length === 0 ? <p className='text-center py-10'>Cart is Empty</p> : <>
                    <div className='space-y-2'>
                        {
                            carts.map((cart) => <div key={cart.id} className='flex justify-between items-center border p-3 rounded-xl'>

                                <div className='flex items-center gap-3'>
                                    <img className='h-20 w-20 object-contain' src={cart.image} alt="" />
                                    <h2 className='text-xl font-bold'>{cart.title}</h2>
                                </div>
                                <div className='flex items-center gap-2'>
                                    <h2 className='text-xl font-bold'>${cart.price}/month</h2>
                                    <button onClick={()=> handleCartDelete(cart)} className='btn btn-error'>X</button>
                                </div>

                            </div>)
                        }
                    </div>
                    <div className='bg-black p-2 rounded-lg flex justify-between text-white bold my-5 font-bold'>
                        <h2>Total Price</h2>
                        <h3>$ {totalPrice}</h3>
                    </div>

                    <div><button onClick={handlePayment} className='btn w-full mb-10 btn-error text-white'> Proceed to Checkout</button></div>
                
                </> 
            }
            
        </div>
    );
};

export default Cart;