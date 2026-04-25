import { useState } from 'react';
import Header from './Header';
import Footer from './Footer';

const Container = () => {
    const [pageType, setPageType] = useState('tv');

    const [cart, setCart] = useState({});

    return (
        <div className='app-container'>
            <Header setPageType = {setPageType} cart = {cart}/>

            <main style = {{padding: '20px', minHeight: '60vh'}}>
                <section style = {{ textAlign: 'center', marginTop: '50px'}}>
                    <h1>Раздел: {pageType.toUpperCase()}</h1>
                    <p>Здесь скоро появится контент</p>
                </section>
            </main>

            <Footer/>

        </div>
    );
};

export default Container;