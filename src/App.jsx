import React, { useState } from 'react';
import emailjs from '@emailjs/browser'; // ✅ correct


function App() {
  const [formData, setFormData] = useState({
    firstName: '',
    email: '',
    phone: '',
    interest: 'All of the Above'
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

 

  const handleSubmit = (e) => {
  e.preventDefault();

  emailjs.send(
    "service_5h0344g",    // ✅ your actual Service ID
    "template_oviizwo",   // ✅ your actual Template ID
    formData,
    "hqrCcUjgV1VRMZh9H"   
  ).then((result) => {
      console.log(result.text);
      alert('✅ Thank you! Check your email for instant access to your free trial.');
  }, (error) => {
      console.error(error.text);
      alert('❌ Oops! Something went wrong, please try again later.');
  });
};


  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Bar - Updated Colors */}
      <nav className="bg-emerald-800 shadow-lg fixed w-full top-0 z-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <span className="text-2xl font-bold text-amber-50">InnerPeace</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('programs')} className="text-amber-100 hover:text-white transition-colors">Programs</button>
              <button onClick={() => scrollToSection('benefits')} className="text-amber-100 hover:text-white transition-colors">Benefits</button>
              <button onClick={() => scrollToSection('instructor')} className="text-amber-100 hover:text-white transition-colors">Instructors</button>
              <button onClick={() => scrollToSection('pricing')} className="text-amber-100 hover:text-white transition-colors">Pricing</button>
              <button onClick={() => scrollToSection('contact')} className="text-amber-100 hover:text-white transition-colors">Contact</button>
              <button 
                onClick={() => scrollToSection('hero')}
                className="bg-amber-500 text-emerald-900 px-6 py-2 rounded-full hover:bg-amber-400 transition-colors font-semibold"
              >
                Free Trial
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-amber-100 hover:text-white"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden bg-emerald-700">
              <div className="px-2 pt-2 pb-3 space-y-1">
                <button onClick={() => scrollToSection('programs')} className="block w-full text-left px-3 py-2 text-amber-100 hover:text-white">Programs</button>
                <button onClick={() => scrollToSection('benefits')} className="block w-full text-left px-3 py-2 text-amber-100 hover:text-white">Benefits</button>
                <button onClick={() => scrollToSection('instructor')} className="block w-full text-left px-3 py-2 text-amber-100 hover:text-white">Instructors</button>
                <button onClick={() => scrollToSection('pricing')} className="block w-full text-left px-3 py-2 text-amber-100 hover:text-white">Pricing</button>
                <button onClick={() => scrollToSection('contact')} className="block w-full text-left px-3 py-2 text-amber-100 hover:text-white">Contact</button>
                <button 
                  onClick={() => scrollToSection('hero')}
                  className="block w-full text-left px-3 py-2 bg-amber-500 text-emerald-900 rounded-lg hover:bg-amber-400 mt-2 font-semibold"
                >
                  Free Trial
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      <section 
  id="hero" 
  className="relative min-h-screen flex items-center justify-center px-4 pt-24 pb-16"
  style={{
    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed',
  }}
>
  <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center w-full">
    {/* Text Section */}
    <div className="text-white px-4">
      <div className="inline-block bg-amber-400 text-emerald-900 px-4 py-2 rounded-full text-sm font-bold mb-6">
        🔥 LIMITED TIME OFFER
      </div>
      
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
        Transform Your Body & Mind 
        <span className="font-light block mt-3">In Just 7 Days - Free!</span>
      </h1>
      
      <p className="text-lg md:text-xl lg:text-2xl mb-8 text-amber-100 font-light leading-relaxed">
        Join <span className="font-bold text-amber-300">52,347+ students</span> who've discovered inner peace, flexibility, and strength through our proven yoga methods. <span className="underline">No experience or credit card needed</span> – just bring an open heart.
      </p>

      {/* Social Proof */}
      <div className="flex items-center mb-8">
        <div className="flex -space-x-3 mr-4">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="w-10 h-10 rounded-full bg-amber-400 border-2 border-emerald-900 flex items-center justify-center text-emerald-900 font-bold">
              {item}
            </div>
          ))}
        </div>
        <div className="text-amber-100">
          <div className="font-bold">4.96/5 rating</div>
          <div className="text-sm">from 2,847 reviews</div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-lg mb-8">
        {[
          { icon: "✨", text: "Free 7-Day Trial", highlight: true },
          { icon: "🧘‍♀️", text: "Expert-Led Classes" },
          { icon: "⏰", text: "Limited Spots Available", highlight: true },
          { icon: "🏆", text: "Proven Results" }
        ].map((item, index) => (
          <div key={index} className={`flex items-center ${item.highlight ? 'text-amber-300 font-semibold' : 'text-amber-100'}`}>
            <span className="text-2xl mr-3">{item.icon}</span>
            <span>{item.text}</span>
          </div>
        ))}
      </div>
      
      {/* Trust Indicators */}
      <div className="flex flex-wrap gap-4 mt-6">
        <div className="flex items-center text-sm text-amber-100">
          <span className="mr-2">🔒</span> 100% Secure
        </div>
        <div className="flex items-center text-sm text-amber-100">
          <span className="mr-2">💳</span> No Credit Card Needed
        </div>
        <div className="flex items-center text-sm text-amber-100">
          <span className="mr-2">↩️</span> Cancel Anytime
        </div>
      </div>
    </div>

    {/* Lead Form */}
    
    <div className="bg-white/95 backdrop-blur-sm text-emerald-900 p-8 md:p-10 rounded-3xl shadow-2xl mx-4 border-2 border-amber-300 relative">
    
      
      
      <h3 className="text-2xl font-bold mb-2 text-center text-emerald-800 pt-4">
        Start Your Free 7-Day Journey Today
      </h3>
      <p className="text-center text-amber-600 mb-6">Only 23 spots remaining this week</p>
      
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <input
            type="text"
            name="firstName"
            placeholder="First Name"
            value={formData.firstName}
            onChange={handleInputChange}
            className="w-full p-4 border border-emerald-300 rounded-xl focus:border-emerald-600 focus:outline-none transition-colors"
            required
          />
        </div>
        <div>
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleInputChange}
            className="w-full p-4 border border-emerald-300 rounded-xl focus:border-emerald-600 focus:outline-none transition-colors"
            required
          />
        </div>
        <div>
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number (Optional)"
            value={formData.phone}
            onChange={handleInputChange}
            className="w-full p-4 border border-emerald-300 rounded-xl focus:border-emerald-600 focus:outline-none transition-colors"
          />
        </div>
        <div>
          <select
            name="interest"
            value={formData.interest}
            onChange={handleInputChange}
            className="w-full p-4 border border-emerald-300 rounded-xl focus:border-emerald-600 focus:outline-none transition-colors"
          >
            <option>Beginner Classes</option>
            <option>Stress Relief</option>
            <option>Flexibility</option>
            <option>Strength Building</option>
            <option>All of the Above</option>
          </select>
        </div>
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-emerald-700 to-emerald-800 text-white font-bold py-4 px-8 rounded-xl text-xl hover:from-emerald-800 hover:to-emerald-900 transform hover:scale-105 transition-all duration-200 shadow-lg flex items-center justify-center"
        >
          <span>CLAIM YOUR FREE TRIAL NOW</span>
          <span className="ml-2">→</span>
        </button>
        <div className="text-center">
          <p className="text-xs text-emerald-700 mb-2">
            🔒 Your information is 100% secure • No credit card required
          </p>
          <div className="flex justify-center items-center text-sm text-emerald-600">
            <span className="mr-2">⭐</span>
            <span>Join 50,000+ happy students</span>
          </div>
        </div>
      </form>
      
      {/* Guarantee Badge */}
      <div className="text-center mt-6 p-3 bg-amber-50 rounded-lg border border-amber-200">
        <p className="text-sm text-emerald-700 font-semibold">
          💚 30-Day Satisfaction Guarantee
        </p>
      </div>
    </div>
  </div>
  

</section>
      {/* Benefits Section - Updated Colors */}
      <section id="benefits" className="py-20 px-4 bg-amber-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-light text-emerald-800 mb-4">
              Why 50,000+ Students Choose Us
            </h2>
            <p className="text-xl text-emerald-700 max-w-3xl mx-auto leading-relaxed">
              Real benefits you'll experience in your first week of practice with our expert instructors
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {[
              {
                icon: "🧘‍♀️",
                title: "Reduce Stress & Anxiety",
                description: "Feel calmer within days. Our breathing techniques and mindful movement help you release daily tension and find your center, even in chaos."
              },
              {
                icon: "💪",
                title: "Build Strength & Flexibility",
                description: "Gain functional strength and graceful flexibility without intimidating gym workouts. Perfect for beginners and experienced practitioners alike."
              },
              {
                icon: "😴",
                title: "Sleep Better Tonight",
                description: "Students report 73% better sleep quality after just 2 weeks. Our evening restorative classes prepare your body and mind for deep, restful sleep."
              },
              {
                icon: "❤️",
                title: "Boost Energy & Mood",
                description: "Replace afternoon crashes with sustained energy. Our morning flows energize your body naturally while releasing mood-boosting endorphins."
              },
              {
                icon: "🎯",
                title: "Improve Focus & Clarity",
                description: "Sharpen your mental focus through meditation and mindful movement. Many students report better productivity and decision-making within weeks."
              },
              {
                icon: "👥",
                title: "Join a Supportive Community",
                description: "Connect with like-minded individuals on a similar journey. Our welcoming community celebrates every milestone, big and small."
              }
            ].map((benefit, index) => (
              <div key={index} className="text-center group bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition-shadow">
                <div className="text-6xl mb-6 transform group-hover:scale-110 transition-transform duration-300">{benefit.icon}</div>
                <h3 className="text-2xl font-semibold mb-4 text-emerald-800">{benefit.title}</h3>
                <p className="text-emerald-700 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
{/* Programs Section - Updated with Working Yoga Pose Images */}
<section id="programs" className="py-20 px-4 bg-emerald-50">
  <div className="max-w-6xl mx-auto">
    <div className="text-center mb-16">
      <h2 className="text-5xl font-light text-emerald-800 mb-4">
        Find Your Perfect Yoga Style
      </h2>
      <p className="text-xl text-emerald-700 max-w-3xl mx-auto">
        Each program is carefully designed to meet you where you are in your wellness journey
      </p>
    </div>
    
    <div className="space-y-16">
      {[
        {
          icon: "🌅",
          title: "Hatha Yoga",
          subtitle: "Foundation & Strength",
          description: "Perfect for beginners. Build strength, flexibility, and confidence through gentle, held poses. Learn proper alignment and breathing techniques that will serve as your foundation for all yoga practices.",
          bestFor: "Complete beginners, seniors, those recovering from injury",
          align: "left",
          image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=700&q=80"
        },
        {
          icon: "🌊",
          title: "Vinyasa Flow",
          subtitle: "Dynamic Movement",
          description: "Energizing sequences that build heat and strength. Connect breath to movement in flowing, dance-like sequences that leave you feeling accomplished and energized throughout your day.",
          bestFor: "Active beginners to intermediate, those wanting cardio benefits",
          align: "right",
          image: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=700&q=80"
        },
        {
          icon: "🌙",
          title: "Restorative Yoga",
          subtitle: "Deep Relaxation",
          description: "Melt away stress with supported poses held for longer periods. Use props to completely relax your nervous system and restore your energy after busy, demanding days.",
          bestFor: "High stress levels, insomnia, chronic pain, busy professionals",
          align: "left",
          image: "https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=700&q=80"
        },
        {
          icon: "⚡",
          title: "Power Yoga",
          subtitle: "Strength & Challenge",
          description: "Build serious strength and endurance through challenging sequences. Sweat, strengthen, and push your limits in a supportive environment that celebrates your progress.",
          bestFor: "Fitness enthusiasts, intermediate to advanced students",
          align: "right",
          image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=700&q=80"
        }
      ].map((program, index) => (
        <div key={index} className={`flex flex-col lg:flex-row items-center gap-12 ${program.align === 'right' ? 'lg:flex-row-reverse' : ''}`}>
          <div className="flex-1">
            <div className="text-6xl mb-4">{program.icon}</div>
            <h3 className="text-3xl font-bold text-emerald-800 mb-2">{program.title}</h3>
            <h4 className="text-xl text-emerald-700 mb-6">{program.subtitle}</h4>
            <p className="text-lg text-emerald-800 mb-6 leading-relaxed">{program.description}</p>
            <div className="bg-white p-4 rounded-lg inline-block border border-emerald-200">
              <p className="text-emerald-800 font-semibold">
                <strong>Perfect for:</strong> {program.bestFor}
              </p>
            </div>
          </div>
          <div className="flex-1 w-full lg:w-auto">
            <div className="bg-emerald-100 h-64 rounded-2xl overflow-hidden shadow-md">
              <img 
                src={program.image} 
                alt={`${program.title} - ${program.subtitle}`}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                onError={(e) => {
                  e.target.src = `https://via.placeholder.com/500x300/4F46E5/FFFFFF?text=${program.title}`;
                }}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* Testimonials Section - Updated Colors */}
      <section className="py-20 px-4 bg-amber-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-light text-emerald-800 mb-4">
              Real Results from Real Students
            </h2>
          </div>
          
          <div className="space-y-12">
            {[
              {
                quote: "I went from barely touching my toes to feeling like a completely different person in 30 days. The transformation isn't just physical – I feel more confident and peaceful in every aspect of my life.",
                author: "Sarah M.",
                title: "Marketing Manager"
              },
              {
                quote: "The stress relief is incredible. I actually look forward to Mondays now! My family has noticed how much calmer and more present I am at home.",
                author: "David L.",
                title: "Father of 3"
              },
              {
                quote: "As a 65-year-old beginner, I was nervous. The instructors made me feel so welcome and capable. Now I'm stronger and more flexible than I was in my 40s.",
                author: "Margaret K.",
                title: "Retired Teacher"
              }
            ].map((testimonial, index) => (
              <div key={index} className="text-center max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-md">
                <div className="flex justify-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-amber-400 text-2xl">⭐</span>
                  ))}
                </div>
                <blockquote className="text-2xl text-emerald-800 mb-6 italic font-light leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>
                <cite className="text-emerald-700 font-semibold text-lg">
                  {testimonial.author}, {testimonial.title}
                </cite>
                {index < 2 && <hr className="mt-12 border-emerald-100" />}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center mt-20">
            <div>
              <div className="text-4xl font-light text-emerald-800 mb-2">4.9/5</div>
              <div className="text-emerald-700">from 2,847 reviews</div>
            </div>
            <div>
              <div className="text-4xl font-light text-emerald-800 mb-2">94%</div>
              <div className="text-emerald-700">continue after free trial</div>
            </div>
            <div>
              <div className="text-4xl font-light text-emerald-800 mb-2">50,000+</div>
              <div className="text-emerald-700">lives transformed</div>
            </div>
            <div>
              <div className="text-4xl font-light text-emerald-800 mb-2">2024</div>
              <div className="text-emerald-700">Best Yoga Studio</div>
            </div>
          </div>
        </div>
      </section>

      {/* Instructor Section - Updated Colors */}
      <section id="instructor" className="py-20 px-4 bg-emerald-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-light text-emerald-800 mb-4">
              Learn from the Best
            </h2>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4 text-emerald-800">
                Maya Patel
              </h3>
              <p className="text-xl text-emerald-700 mb-6">E-RYT 500, Yoga Alliance Certified</p>
              
              <p className="text-lg text-emerald-800 mb-8 leading-relaxed">
                With over 12 years of teaching experience and training in India, Bali, and Costa Rica, Maya brings authentic yoga wisdom with modern accessibility. She's helped over 10,000 students discover their strength and inner peace.
              </p>
              
              <div className="space-y-3 mb-8 text-emerald-800">
                <div>✓ 500-Hour Registered Yoga Teacher (E-RYT 500)</div>
                <div>✓ Certified in Trauma-Informed Yoga</div>
                <div>✓ Advanced Training in Ayurveda & Meditation</div>
                <div>✓ Featured in Yoga Journal, Mind Body Green</div>
                <div>✓ Former anxiety sufferer turned wellness advocate</div>
              </div>
              
              <blockquote className="text-xl italic text-emerald-800 border-l-4 border-amber-400 pl-6">
                "I believe yoga should be accessible to every body and every life situation. That's why our classes meet you exactly where you are."
              </blockquote>
            </div>
            
            <div className="text-center">
              <div className="bg-emerald-100 w-80 h-80 rounded-full mx-auto mb-8 flex items-center justify-center text-9xl text-emerald-400">
                🧘‍♀️
              </div>
              <p className="text-emerald-800 leading-relaxed text-lg">
                Our certified instructor team includes specialists in prenatal yoga, seniors yoga, yoga therapy, and adaptive yoga for different abilities and needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section - Updated Colors */}
      <section id="pricing" className="py-20 px-4 bg-amber-50">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl font-light text-emerald-800 mb-16">
            Choose Your Plan
          </h2>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Free Trial */}
            <div className="p-8 bg-white border-2 border-emerald-200 rounded-2xl">
              <h3 className="text-2xl font-semibold mb-4 text-emerald-800">Free Trial</h3>
              <div className="text-4xl font-light mb-2 text-emerald-800">$0</div>
              <div className="text-emerald-700 mb-8">7 days free</div>
              <ul className="space-y-4 mb-8 text-left text-emerald-800">
                <li className="flex items-center">
                  <span className="text-emerald-600 mr-3 text-lg">✓</span>
                  <span>All live classes</span>
                </li>
                <li className="flex items-center">
                  <span className="text-emerald-600 mr-3 text-lg">✓</span>
                  <span>Full video library</span>
                </li>
                <li className="flex items-center">
                  <span className="text-emerald-600 mr-3 text-lg">✓</span>
                  <span>Community access</span>
                </li>
                <li className="flex items-center">
                  <span className="text-emerald-600 mr-3 text-lg">✓</span>
                  <span>No credit card required</span>
                </li>
              </ul>
              <button 
                onClick={() => scrollToSection('hero')}
                className="w-full py-4 px-6 rounded-xl font-semibold bg-emerald-700 text-white hover:bg-emerald-800 transition-colors"
              >
                Start Free Trial
              </button>
            </div>

            {/* Monthly Plan */}
            <div className="p-8 bg-emerald-700 text-white rounded-2xl relative scale-105">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-amber-400 text-emerald-900 px-6 py-2 rounded-full text-sm font-bold">
                Most Popular
              </div>
              <h3 className="text-2xl font-semibold mb-4">Monthly</h3>
              <div className="text-4xl font-light mb-2">$79</div>
              <div className="text-emerald-200 mb-8">per month</div>
              <ul className="space-y-4 mb-8 text-left">
                <li className="flex items-center">
                  <span className="text-amber-300 mr-3 text-lg">✓</span>
                  <span>Everything in Free Trial</span>
                </li>
                <li className="flex items-center">
                  <span className="text-amber-300 mr-3 text-lg">✓</span>
                  <span>Priority class booking</span>
                </li>
                <li className="flex items-center">
                  <span className="text-amber-300 mr-3 text-lg">✓</span>
                  <span>Monthly workshops</span>
                </li>
                <li className="flex items-center">
                  <span className="text-amber-300 mr-3 text-lg">✓</span>
                  <span>Cancel anytime</span>
                </li>
              </ul>
              <button className="w-full py-4 px-6 rounded-xl font-semibold bg-amber-400 text-emerald-900 hover:bg-amber-300 transition-colors">
                Choose Monthly
              </button>
            </div>

            {/* Annual Plan */}
            <div className="p-8 bg-white border-2 border-emerald-200 rounded-2xl">
              <h3 className="text-2xl font-semibold mb-4 text-emerald-800">Annual</h3>
              <div className="text-4xl font-light mb-2 text-emerald-800">$599</div>
              <div className="text-emerald-600 font-semibold mb-8">Save $349/year</div>
              <ul className="space-y-4 mb-8 text-left text-emerald-800">
                <li className="flex items-center">
                  <span className="text-emerald-600 mr-3 text-lg">✓</span>
                  <span>Everything in Monthly</span>
                </li>
                <li className="flex items-center">
                  <span className="text-emerald-600 mr-3 text-lg">✓</span>
                  <span>1-on-1 progress session</span>
                </li>
                <li className="flex items-center">
                  <span className="text-emerald-600 mr-3 text-lg">✓</span>
                  <span>Exclusive retreat access</span>
                </li>
                <li className="flex items-center">
                  <span className="text-emerald-600 mr-3 text-lg">✓</span>
                  <span>Guest passes included</span>
                </li>
              </ul>
              <button className="w-full py-4 px-6 rounded-xl font-semibold bg-emerald-700 text-white hover:bg-emerald-800 transition-colors">
                Choose Annual
              </button>
            </div>
          </div>

          <p className="text-emerald-700 mt-12 max-w-2xl mx-auto leading-relaxed">
            All plans include unlimited access to live classes, our complete video library, and our supportive community. Start with your free trial and upgrade anytime.
          </p>
        </div>
      </section>

      {/* FAQ Section - Updated Colors */}
      <section className="py-20 px-4 bg-emerald-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-light text-emerald-800 mb-4">
              Questions? We've Got Answers
            </h2>
          </div>
          
          <div className="space-y-8">
            {[
              {
                question: "I'm a complete beginner. Will I fit in?",
                answer: "Absolutely! 60% of our students start as complete beginners. Our instructors provide modifications for every pose, and our community is incredibly welcoming and supportive."
              },
              {
                question: "What if I'm not flexible at all?",
                answer: "Perfect – you're exactly who yoga is for! Flexibility is a result of yoga, not a requirement. You'll be amazed how quickly your body opens up with consistent practice."
              },
              {
                question: "How often should I practice?",
                answer: "We recommend starting with 2-3 classes per week. Many students see significant improvements in just 7-14 days with consistent practice."
              },
              {
                question: "What do I need to bring?",
                answer: "Just comfortable clothes and water! We provide mats, blocks, straps, and all props. You can also bring your own mat if you prefer."
              },
              {
                question: "Are there age restrictions?",
                answer: "We welcome students from 16-86! We have classes specifically designed for different life stages and mobility levels."
              },
              {
                question: "What's your cancellation policy?",
                answer: "Cancel anytime with 30 days notice. No hassle, no fees. We want you to feel completely comfortable trying us out."
              }
            ].map((faq, index) => (
              <div key={index} className="border-b border-emerald-200 pb-6">
                <h3 className="text-xl font-semibold mb-3 text-emerald-800">{faq.question}</h3>
                <p className="text-emerald-700 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section - Updated Colors */}
      <section id="contact" className="py-20 px-4 bg-emerald-800 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl font-light mb-8">
            Your Journey to Wellness Starts Right Now
          </h2>
          
          <p className="text-xl mb-12 text-amber-100 font-light">
            Limited Time: New student spots filling fast for this month's programs
          </p>
          
          <button 
            onClick={() => scrollToSection('hero')}
            className="bg-amber-400 text-emerald-900 font-bold py-4 px-12 rounded-full text-xl hover:bg-amber-300 transform hover:scale-105 transition-all duration-200 shadow-2xl mb-16"
          >
            CLAIM YOUR FREE 7 DAYS
          </button>
          
          <div className="grid md:grid-cols-3 gap-12 text-left">
            <div>
              <h3 className="text-xl font-semibold mb-4">💬 Questions? Let's Chat!</h3>
              <div className="space-y-2 text-amber-100">
                <div>WhatsApp: +(91) 6511848424</div>
                <div>Email: hello@innerpeaceyoga.com</div>
                <div>Phone: (555) 123-YOGA</div>
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold mb-4">📍 Visit Our Studio</h3>
              <div className="text-amber-100">
                123 Wellness Way<br />
                Lucknow, UP 226023<br />
                Free parking available
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold mb-4">🔒 Your Trust Matters</h3>
              <div className="space-y-1 text-amber-100">
                <div>Privacy Protected</div>
                <div>100% Satisfaction Guaranteed</div>
                <div>No Credit Card Required</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer - Updated Colors */}
      <footer className="bg-emerald-900 text-amber-100 py-8 px-4 text-center">
        <p>&copy; 2024 InnerPeace Yoga School. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;