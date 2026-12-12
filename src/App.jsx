import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProductList from './components/ProductList';
import OrderForm from './components/OrderForm';
import OrdersList from './components/OrdersList';

const API = 'http://localhost:3000';

const emptyForm = {
  customerName: '',
  email: '',
  phone: '',
  product: '',
  message: ''
};

export default function App() {
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [formData, setFormData] = useState(emptyForm);
  const [orderMessage, setOrderMessage] = useState('');
  const [orders, setOrders] = useState([]);
  const [ordersMessage, setOrdersMessage] = useState('');

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch(API + '/products');
        if (!response.ok) {
          throw new Error('Products could not be loaded');
        }
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        setOrderMessage('Could not load the collection. Please check the NestJS server.');
        console.error(error);
      } finally {
        setLoadingProducts(false);
      }
    }

    loadProducts();
  }, []);

  function handleFormChange(event) {
    const { name, value } = event.target;
    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));
  }

  function handleRequestPiece(productName) {
    setFormData((previousData) => ({
      ...previousData,
      product: productName
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setOrderMessage('Submitting your request...');

    try {
      const response = await fetch(API + '/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-store-access': 'elara'
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Request could not be submitted');
      }

      setOrderMessage(
        'Thank you! Your request #' + result.id +
        ' has been submitted. Status: ' + result.status
      );
      setFormData(emptyForm);
    } catch (error) {
      setOrderMessage(error.message);
    }
  }

  async function loadOrders() {
    setOrdersMessage('Loading requests...');

    try {
      const response = await fetch(API + '/orders');
      if (!response.ok) {
        throw new Error('Orders could not be loaded');
      }

      const data = await response.json();
      setOrders(data);
      setOrdersMessage(data.length === 0 ? 'No requests submitted yet.' : '');
    } catch (error) {
      setOrdersMessage('Could not load requests. Check the NestJS server.');
    }
  }

  return (
    <>


<Navbar />

<section className="hero">

    <div className="container">

        <div className="row align-items-center min-vh-100">

            <div className="col-lg-8">

                <div className="hero-content">

                    <div className="crown mb-3">
                        ♛
                    </div>

                    <div className="eyebrow mb-3">
                        THE ROYAL ART OF RARE BEAUTY
                    </div>

                    <h1 className="mb-4">

                        Crafted BY ALIZAY AYYUB
                        <br />

                        for <span>Royalty.</span>

                    </h1>

                    <p className="mb-4">

                        Discover extraordinary diamonds transformed
                        into timeless masterpieces. Where emerald
                        elegance meets royal gold and every jewel
                        carries a story worth remembering.

                    </p>

                    <div className="d-flex flex-wrap gap-2">

                        <a
                            href="#collection"
                            className="gold-filled">

                            EXPLORE THE COLLECTION

                        </a>

                        <a
                            href="#appointment"
                            className="outline-btn">

                            PRIVATE VIEWING

                        </a>

                    </div>

                </div>

            </div>

        </div>

    </div>

    <div className="hero-caption">

        ÉLARA BY ALIZAY AYYUB • EST. 1926 • ROYAL DIAMOND HOUSE

    </div>

</section>

<section className="intro">

    <div className="container">

        <div className="ornament mb-3">
            ✦
        </div>

        <h2>
            Where <span>Brilliance</span> Becomes Legacy
        </h2>

        <p className="mt-3 mx-auto">

            ÉLARA BY ALIZAY AYYUB creates exceptional jewelry
            for extraordinary moments. Every creation is inspired
            by royal craftsmanship, refined through modern design,
            and finished with an uncompromising attention to detail.

        </p>

    </div>

</section>

<section className="collection" id="collection">

    <div className="container">

        <div className="section-heading mb-5">

            <div className="section-label">
                THE ROYAL COLLECTION
            </div>

            <h2 className="mt-2">
                Jewels of Distinction
            </h2>

            <p>
                Four expressions of timeless royal elegance.
            </p>

        </div>

        <ProductList products={products} onRequestPiece={handleRequestPiece} loading={loadingProducts} />

    </div>

</section>

<section className="royal" id="royal">

    <div className="container">

        <div className="row align-items-center g-4">

            <div className="col-12 col-lg-6">

                <div className="royal-image">

                    <img
                        src="https://images.pexels.com/photos/7541807/pexels-photo-7541807.jpeg?auto=compress&cs=tinysrgb&w=1600"
                        alt="Royal Jewelry Collection" />

                </div>

            </div>

            <div className="col-12 col-lg-6">

                <div className="royal-content">

                    <div className="section-label">
                        THE MAHARAJA COLLECTION
                    </div>

                    <h2 className="my-3">

                        A Legacy
                        <br />

                        in Every <span>Stone.</span>

                    </h2>

                    <p className="mb-4">

                        Inspired by the grandeur of royal courts,
                        this collection combines deep emerald tones,
                        warm gold and exceptional diamonds into pieces
                        designed to become heirlooms.

                    </p>

                    <div className="royal-feature d-flex gap-3 py-3">

                        <strong>
                            01
                        </strong>

                        <div>

                            <h5 className="mb-1">
                                Rare Natural Diamonds
                            </h5>

                            <p className="mb-0">
                                Selected for exceptional brilliance
                                and character.
                            </p>

                        </div>

                    </div>

                    <div className="royal-feature d-flex gap-3 py-3">

                        <strong>
                            02
                        </strong>

                        <div>

                            <h5 className="mb-1">
                                Royal Craftsmanship
                            </h5>

                            <p className="mb-0">
                                Every detail refined by skilled artisans.
                            </p>

                        </div>

                    </div>

                    <div className="royal-feature d-flex gap-3 py-3">

                        <strong>
                            03
                        </strong>

                        <div>

                            <h5 className="mb-1">
                                Designed for Generations
                            </h5>

                            <p className="mb-0">
                                Timeless pieces created to become
                                family heirlooms.
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    </div>

</section>

<section className="quality" id="quality">

    <div className="container">

        <div className="section-label">
            OUR FOUR C'S
        </div>

        <h2 className="mt-2">
            The Language of Diamonds
        </h2>

        <p className="quality-intro mb-5">
            Four characteristics define every extraordinary diamond.
        </p>

        <div className="row g-4">

            <div className="col-12 col-sm-6 col-lg-3">

                <div className="quality-card">

                    <div className="quality-letter">
                        C
                    </div>

                    <h4>
                        Cut
                    </h4>

                    <p>
                        Precision that determines how beautifully
                        a diamond captures and reflects light.
                    </p>

                </div>

            </div>

            <div className="col-12 col-sm-6 col-lg-3">

                <div className="quality-card">

                    <div className="quality-letter">
                        C
                    </div>

                    <h4>
                        Clarity
                    </h4>

                    <p>
                        The natural characteristics that make
                        every diamond beautifully individual.
                    </p>

                </div>

            </div>

            <div className="col-12 col-sm-6 col-lg-3">

                <div className="quality-card">

                    <div className="quality-letter">
                        C
                    </div>

                    <h4>
                        Color
                    </h4>

                    <p>
                        Carefully selected tones that reveal
                        the diamond's natural character.
                    </p>

                </div>

            </div>

            <div className="col-12 col-sm-6 col-lg-3">

                <div className="quality-card">

                    <div className="quality-letter">
                        C
                    </div>

                    <h4>
                        Carat
                    </h4>

                    <p>
                        The weight of a diamond,
                        measured with exact precision.
                    </p>

                </div>

            </div>

        </div>

    </div>

</section>

<section className="quote" id="story">

    <div className="container">

        <div className="quote-box mx-auto">

            <div className="section-label">
                THE ÉLARA PHILOSOPHY
            </div>

            <h2 className="my-4">

                “True luxury is not what shines
                the brightest. It is what remains
                unforgettable.”

            </h2>

            <p>

                From the first sketch to the final polish,
                every ÉLARA creation is shaped with patience,
                precision and purpose.

            </p>

        </div>

    </div>

</section>

<section className="experience">

    <div className="container">

        <div className="row align-items-center g-4">

            <div className="col-12 col-lg-6">

                <div className="experience-image">

                    <img
                        src="https://images.pexels.com/photos/10293692/pexels-photo-10293692.jpeg?auto=compress&cs=tinysrgb&w=1600"
                        alt="Luxury Jewelry Experience" />

                </div>

            </div>

            <div className="col-12 col-lg-6">

                <div className="experience-content">

                    <div className="section-label">
                        THE ÉLARA EXPERIENCE
                    </div>

                    <h2 className="my-3">

                        Luxury,
                        <br />
                        Made Personal.

                    </h2>

                    <p>

                        Enter a world designed around you.
                        Our private consultations allow you
                        to explore exceptional diamonds,
                        discover bespoke designs and select
                        a jewel worthy of your story.

                    </p>

                    <ul className="experience-list p-0 mt-4 mb-0">

                        <li>
                            Private Diamond Consultation
                        </li>

                        <li>
                            Bespoke Jewelry Design
                        </li>

                        <li>
                            Personal Collection Viewing
                        </li>

                        <li>
                            Certified Diamond Selection
                        </li>

                    </ul>

                </div>

            </div>

        </div>

    </div>

</section>

<section className="appointment" id="appointment">

    <div className="container">

        <div className="section-label">
            BY PRIVATE INVITATION
        </div>

        <h2 className="my-3">
            Begin Your ÉLARA Journey
        </h2>

        <p className="mb-4">

            Discover a collection created for those
            who expect nothing ordinary.

        </p>

        <OrderForm formData={formData} onChange={handleFormChange} onSubmit={handleSubmit} selectedProduct={formData.product} products={products} message={orderMessage} />
        <OrdersList orders={orders} onLoadOrders={loadOrders} message={ordersMessage} />

    </div>

</section>

<Footer />


    </>
  );
}
