import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const Home = ({ pageType }) => {
    const filteredProducts = products.filter(product => product.category === pageType);

    return (
        <div style={{ 
            display: 'flex',          
            padding: '0 80px',        
            fontFamily: "'Inter', sans-serif" 
        }}>

            <aside style={{ 
                width: '260px',                
                padding: '40px 24px 40px 0',   
                borderRight: '1px solid #F5F5F5' 
            }}>
                <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '24px' }}>Filters</h3>
                
                <div style={{ marginBottom: '32px' }}>
                    <label style={{ display: 'block', color: '#717182', fontSize: '14px', marginBottom: '12px' }}>Brand</label>
                    <select style={{ 
                        width: '100%',            
                        padding: '10px',          
                        borderRadius: '8px',      
                        border: '1px solid #E5E5E5', 
                        cursor: 'pointer'         
                    }}>
                        <option>All Brands</option>
                        <option>Samsung</option>
                        <option>LG</option>
                    </select>
                </div>

                <div style={{ marginBottom: '32px' }}>
                    <label style={{ display: 'block', color: '#717182', fontSize: '14px', marginBottom: '12px' }}>Price Range</label>
                    <div style={{ display: 'flex', gap: '8px' }}>
                        <input type="number" placeholder="Min" style={{ width: '50%', padding: '10px', borderRadius: '8px', border: '1px solid #E5E5E5' }} />
                        <input type="number" placeholder="Max" style={{ width: '50%', padding: '10px', borderRadius: '8px', border: '1px solid #E5E5E5' }} />
                    </div>
                </div>

                <button style={{ 
                    width: '100%',               
                    padding: '12px',             
                    backgroundColor: '#0A0A0A',  
                    color: '#ffffff',            
                    border: 'none',              
                    borderRadius: '8px',         
                    fontWeight: '500',           
                    cursor: 'pointer'            
                }}>
                    Apply Filters
                </button>

                <div style={{ 
                    marginTop: '60px',           
                    padding: '20px',             
                    backgroundColor: '#D72C45',  
                    borderRadius: '12px',        
                    color: '#ffffff',            
                    position: 'relative'         
                }}>
                    <span style={{ position: 'absolute', top: '10px', right: '12px', cursor: 'pointer', fontSize: '18px', opacity: 0.8 }}>×</span>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10"></circle>
                            <polyline points="12 6 12 12 16 14"></polyline>
                        </svg>
                        <span style={{ fontSize: '18px', fontWeight: '600' }}>Special Deal!</span>
                    </div>

                    <p style={{ fontSize: '14px', lineHeight: '1.4', margin: '0 0 16px 0', opacity: 0.9 }}>
                        Register now to unlock exclusive offers and discounts
                    </p>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                        <span style={{ fontSize: '13px', opacity: 0.9 }}>Offer expires in:</span>
                        <span style={{ fontSize: '22px', fontWeight: '700', letterSpacing: '1px' }}>0:57:39</span>
                    </div>
                </div>
            </aside>

            <main style={{ 
                flex: 1,                    
                padding: '40px 0 40px 40px' 
            }}>
                <div style={{ marginBottom: '32px', fontSize: '16px', fontWeight: '500' }}>
                    {filteredProducts.length} products
                </div>

                <div style={{ 
                    display: 'grid',         
                    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
                    gap: '24px'              
                }}>
                    {filteredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </main>

        </div>
    );
};

export default Home;