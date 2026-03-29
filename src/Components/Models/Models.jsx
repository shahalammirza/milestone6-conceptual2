import React, { use } from 'react';
import ModelCard from '../ModelCard/ModelCard';

const Models = ({modelPromise, carts, setCarts}) => {
    const models = use(modelPromise);
    return (
        <div className='w-10/12 mx-auto'>
            <div className='text-center'>
                <h2 className='text-5xl font-bold'>Choose Your AI Model</h2>
                <p className='pt-2'>One subscription gives you access to all frontier AI</p>
            </div>
            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-5 mb-9'>
                {
                    models.map((model) => <ModelCard key={model.id} model={model} carts={carts} setCarts={setCarts}></ModelCard>)
                }
            </div>
        </div>
    );
};

export default Models;