import { useState } from "react";
import { toast } from "react-toastify";

const ModelCard = ({model, carts, setCarts}) => {
    const [isSubscribed, setIsSubscribed] = useState(false);
    
    const handleSubscription = ()=>{
        setIsSubscribed(true)
        const isFound = carts.find((item)=> item.id === model.id);
        if(isFound){
            toast.error("Item is already in cart")
            return
        }

        setCarts([...carts, model])
        toast.success("Item added to cart")
    }
    return (
        <div className='shadow-lg border-zinc-200 rounded-lg overflow-hidden'>            
            <div className='h-[140px] flex justify-center items-center bg-zinc-200'>
                <img className='h-[90px] w-[90px] object-contain' src={model.image} alt="" />
            </div>
            <div className='p-4 space-y-3'>
                <h2 className='text-2xl font-bold'>{model.title}</h2>
                <p className='text-[13px]'>{model.description}</p>
                <p className='text-[18px] font-bold'>{model.price}$/month</p>
                <button onClick={handleSubscription} className='btn w-full bg-red-500 text-white'>
                    {
                        isSubscribed ? "Subscribed" : "Subscribed Now"
                    }
                </button>
            </div>
        </div>
    );
};

export default ModelCard;