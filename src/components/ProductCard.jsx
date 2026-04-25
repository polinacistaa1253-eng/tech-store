import { useState } from 'react';

const ProductCard = ({ product }) => {
  const [count, setCount] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div style={{ 
      border: '1px solid #F5F5F5', 
      borderRadius: '12px', 
      padding: '16px', 
      position: 'relative', 
      display: 'flex', 
      flexDirection: 'column',
      backgroundColor: '#fff'
    }}>
      
      {product.isSpecialOffer && (
        <span style={{ 
          position: 'absolute', 
          top: '12px', 
          left: '12px', 
          backgroundColor: '#D72C45', 
          color: '#fff', 
          padding: '4px 8px', 
          borderRadius: '4px', 
          fontSize: '10px', 
          fontWeight: '700', 
          zIndex: 1 
        }}>
          SPECIAL OFFER
        </span>
      )}

      <button 
        onClick={() => setIsFavorite(!isFavorite)}
        style={{ 
          position: 'absolute', 
          top: '12px', 
          right: '12px', 
          background: 'none', 
          border: 'none', 
          cursor: 'pointer', 
          zIndex: 1 
        }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill={isFavorite ? "#D72C45" : "none"} stroke={isFavorite ? "#D72C45" : "#717182"} strokeWidth="2">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l8.84-8.84 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
        </svg>
      </button>

      <div style={{ height: '200px', marginBottom: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <img src={product.images[0]} alt={product.model} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
      </div>

      <div style={{ color: '#717182', fontSize: '12px', textTransform: 'uppercase' }}>{product.make}</div>
      
      <h4 style={{ 
        fontSize: '16px', 
        fontWeight: '600', 
        margin: '4px 0 12px 0', 
        display: '-webkit-box', 
        WebkitLineClamp: 2, 
        WebkitBoxOrient: 'vertical', 
        overflow: 'hidden', 
        height: '40px' 
      }}>
        {product.model}
      </h4>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
        <div style={{ fontSize: '18px', fontWeight: '700' }}>${product.price.toLocaleString()}</div>

        {count === 0 ? (
          <button 
            onClick={() => setCount(1)}
            style={{ 
              backgroundColor: '#0A0A0A', 
              color: '#fff', 
              border: 'none', 
              borderRadius: '8px', 
              padding: '8px 16px', 
              cursor: 'pointer',
              fontWeight: '500'
            }}
          >
            Add to Cart
          </button>
        ) : (
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '12px', 
            backgroundColor: '#F5F5F5', 
            borderRadius: '8px', 
            padding: '6px 12px' 
          }}>
            <button onClick={() => setCount(count - 1)} style={{ border: 'none', background: 'none', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px' }}>−</button>
            <span style={{ fontSize: '14px', fontWeight: '600', minWidth: '20px', textAlign: 'center' }}>{count}</span>
            <button onClick={() => setCount(count + 1)} style={{ border: 'none', background: 'none', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px' }}>+</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;