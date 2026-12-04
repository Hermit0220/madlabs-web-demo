import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Products.css';
import { AnimatedHeading } from '../ui';

interface Product {
  id: number;
  title: string;
  image: string;
  link?: string;
}

const products: Product[] = [
  {
    id: 1,
    title: 'MAD PULSE',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070',
    link: '/kpi',
  },
  {
    id: 2,
    title: 'VOX AI',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2000',
    link: '/ai-persona',
  },
  {
    id: 3,
    title: 'MAD HR',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070',
    link: '/hr',
  },
  {
    id: 4,
    title: 'ACMS',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=2070',
    link: '/com-tracker',
  },
];

const getRelativeIndex = (index: number, activeIndex: number, length: number) => {
  let relative = index - activeIndex;
  if (relative > length / 2) relative -= length;
  else if (relative <= -length / 2) relative += length;
  return relative;
};

const MobileProductsCarousel: React.FC<{
  products: Product[];
  navigate: ReturnType<typeof useNavigate>;
}> = ({ products, navigate }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  // Duplicate to 8 items to ensure a large invisible buffer for wrapping
  const extendedProducts = [...products, ...products];
  const length = extendedProducts.length;

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
    setIsHovering(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    setIsHovering(false);
    if (touchStart === null) return;
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;
    if (diff > 40) {
      setActiveIndex((prev) => (prev + 1) % length);
    } else if (diff < -40) {
      setActiveIndex((prev) => (prev - 1 + length) % length);
    }
    setTouchStart(null);
  };

  useEffect(() => {
    if (isHovering) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isHovering, length]);

  return (
    <div className="mobile-products-wrapper">
      <AnimatedHeading as="h2" className="mobile-products-title">
        Our Products.
      </AnimatedHeading>

      <div
        className="mobile-products-track-fm"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        style={{
          position: 'relative',
          width: '100%',
          height: 280,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          overflow: 'hidden',
        }}
      >
        {extendedProducts.map((product, index) => {
          const relativeIndex = getRelativeIndex(index, activeIndex, length);
          const isActive = relativeIndex === 0;

          return (
            <motion.div
              key={`${product.id}-${index}`}
              onClick={() => {
                if (isActive && product.link) {
                  navigate(product.link);
                  window.scrollTo(0, 0);
                } else if (relativeIndex !== 0) {
                  setActiveIndex((prev) => (prev + relativeIndex + length) % length);
                }
              }}
              initial={false}
              animate={{
                x: relativeIndex * 219,
                scale: relativeIndex === 0 ? 1 : 0.9,
                opacity: Math.abs(relativeIndex) <= 1 ? (relativeIndex === 0 ? 1 : 0.5) : 0,
                zIndex: relativeIndex === 0 ? 2 : 1,
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              style={{
                position: 'absolute',
                width: 203,
                height: 254,
                borderRadius: 12,
                overflow: 'hidden',
                cursor: 'pointer',
                background: 'linear-gradient(0deg, #E4E1EE, #E4E1EE)',
                pointerEvents: Math.abs(relativeIndex) <= 1 ? 'auto' : 'none',
              }}
            >
              <div
                className="mobile-product-bg"
                style={{ backgroundImage: `url(${product.image})` }}
              />
              <div className="mobile-product-overlay" />
              <h3 className="mobile-product-name">{product.title}</h3>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

const Products: React.FC = () => {
  const [expandedId, setExpandedId] = useState<number>(1);
  const [isMobile, setIsMobile] = useState(false);
  const [tappedId, setTappedId] = useState<number | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 480);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (isMobile) {
    return (
      <section className="products-section" id="work">
        <MobileProductsCarousel products={products} navigate={navigate} />
      </section>
    );
  }

  return (
    <section className="products-section" id="work">
      <AnimatedHeading as="h2" className="products-title">
        Our Products.
      </AnimatedHeading>

      <div className="products-accordion" onMouseLeave={() => setExpandedId(1)}>
        {products.map((product, index) => (
          <div
            key={product.id}
            className={`product-panel ${expandedId === product.id ? 'expanded' : ''} ${index === products.length - 1 ? 'last-panel' : ''} ${tappedId === product.id ? 'tapped' : ''}`}
            onMouseEnter={() => setExpandedId(product.id)}
            onClick={() => {
              if (window.innerWidth > 480) {
                // Desktop: navigate on click
                if (product.link) {
                  navigate(product.link);
                  window.scrollTo(0, 0);
                }
              } else {
                // Mobile: single tap — gradient slides up then navigates
                setTappedId(product.id);
                setTimeout(() => {
                  if (product.link) {
                    navigate(product.link);
                    window.scrollTo(0, 0);
                  }
                }, 400);
              }
            }}
          >
            <div
              className="product-bg-image"
              style={{ backgroundImage: `url(${product.image})` }}
            />
            <div className="product-overlay" />
            <h3 className="product-panel-title">{product.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;
