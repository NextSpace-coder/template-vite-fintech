import { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import AOS from 'aos';
import Header from '@/components/fintech/Header';
import Footer from '@/components/fintech/Footer';

export default function Apply() {
  useEffect(() => {
    AOS.init({ once: true, disable: 'phone', duration: 700, easing: 'ease-out-cubic' });
  }, []);

  return (
    <>
      <Header />
      <main className="grow">
        <section>
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="pt-36 pb-12 md:pt-40 md:pb-20">
              <div className="lg:flex lg:space-x-12 xl:space-x-16">
                <div className="grow lg:mt-16 mb-16 lg:mb-0 text-center lg:text-left">
                  <h1 className="h2 mb-8">Build flexible cards for your business</h1>
                  <div className="mb-12">
                    <ul className="inline-flex flex-col text-slate-500 space-y-2.5">
                      <li className="flex items-center text-left"><span className="shrink-0 mr-3 w-5 h-5 rounded-full bg-blue-100" /><span>Create cards that work exactly as you configured them</span></li>
                      <li className="flex items-center text-left"><span className="shrink-0 mr-3 w-5 h-5 rounded-full bg-blue-100" /><span>Focus critical resources on your core business</span></li>
                      <li className="flex items-center text-left"><span className="shrink-0 mr-3 w-5 h-5 rounded-full bg-blue-100" /><span>Make real-time decisions on charges and spendings.</span></li>
                    </ul>
                  </div>
                  <div className="w-full">
                    <div className="text-xs text-slate-400 font-[350] uppercase tracking-wider text-center lg:text-left mb-5">Trusted by leading companies</div>
                    <div className="flex flex-nowrap items-center justify-center lg:justify-start -m-4 lg:-m-2 xl:-m-4">
                      <div className="p-4 lg:p-2 xl:p-4"><Image className="inline-flex max-w-full" src={'/images/logo-techcorp.svg'} alt="TechCorp" /></div>
                      <div className="p-4 lg:p-2 xl:p-4"><Image className="inline-flex max-w-full" src={'/images/logo-innovate.svg'} alt="Innovate" /></div>
                      <div className="p-4 lg:p-2 xl:p-4"><Image className="inline-flex max-w-full" src={'/images/logo-global.svg'} alt="Global" /></div>
                      <div className="p-4 lg:p-2 xl:p-4"><Image className="inline-flex max-w-full" src={'/images/logo-venture.svg'} alt="Venture" /></div>
                    </div>
                  </div>
                </div>
                <div className="relative shrink-0 text-center lg:text-left">
                  <div className="absolute inset-0 mb-44 -mx-4 sm:-mx-6 lg:-mt-[9999px] lg:ml-0 lg:-mr-[9999px] rounded-bl-[100px] bg-gradient-to-tr from-blue-600 to-blue-500 pointer-events-none -z-10" aria-hidden="true" />
                  <Image className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 -mt-40 ml-20 pointer-events-none -z-10 max-w-none mix-blend-lighten" src={'/images/hero-illustration.svg'} alt="Illustration" aria-hidden="true" />
                  <div className="flex pt-12 lg:pt-0 lg:pl-12 xl:pl-20">
                    <div className="w-full max-w-[480px] mx-auto lg:w-[480px] lg:max-w-none lg:mx-0 xl:w-[512px] bg-white p-6 shadow-2xl">
                      <form>
                        <div className="space-y-4">
                          <div className="sm:flex items-start justify-between sm:space-x-4">
                            <label className="block text-sm leading-5 mt-2.5 text-foreground font-[550] text-left mb-1.5 sm:mb-0" htmlFor="first-name">First name</label>
                            <div className="sm:w-72 xl:w-80 shrink-0"><input id="first-name" className="form-input text-sm py-2 w-full" type="text" placeholder="Alex" required /></div>
                          </div>
                          <div className="sm:flex items-start justify-between sm:space-x-4">
                            <label className="block text-sm leading-5 mt-2.5 text-foreground font-[550] text-left mb-1.5 sm:mb-0" htmlFor="last-name">Last name</label>
                            <div className="sm:w-72 xl:w-80 shrink-0"><input id="last-name" className="form-input text-sm py-2 w-full" type="text" placeholder="Johnson" required /></div>
                          </div>
                          <div className="sm:flex items-start justify-between sm:space-x-4">
                            <label className="block text-sm leading-5 mt-2.5 text-foreground font-[550] text-left mb-1.5 sm:mb-0" htmlFor="email">Work email</label>
                            <div className="sm:w-72 xl:w-80 shrink-0"><input id="email" className="form-input text-sm py-2 w-full" type="email" placeholder="alex@example.com" required /></div>
                          </div>
                          <div className="sm:flex items-start justify-between sm:space-x-4">
                            <label className="block text-sm leading-5 mt-2.5 text-foreground font-[550] text-left mb-1.5 sm:mb-0" htmlFor="website">Website</label>
                            <div className="sm:w-72 xl:w-80 shrink-0"><input id="website" className="form-input text-sm py-2 w-full" type="text" placeholder="example.com" required /></div>
                          </div>
                          <div className="sm:flex items-start justify-between sm:space-x-4">
                            <label className="block text-sm leading-5 mt-2.5 text-foreground font-[550] text-left mb-1.5 sm:mb-0" htmlFor="company-size">Company size</label>
                            <div className="sm:w-72 xl:w-80 shrink-0">
                              <select id="company-size" className="form-select text-sm py-2 w-full" required>
                                <option>Less than 10</option>
                                <option>More than 10</option>
                                <option>More than 20</option>
                                <option>More than 50</option>
                              </select>
                            </div>
                          </div>
                          <div className="sm:flex items-start justify-between sm:space-x-4">
                            <label className="block text-sm leading-5 mt-2.5 text-foreground font-[550] text-left mb-1.5 sm:mb-0" htmlFor="country">Country</label>
                            <div className="sm:w-72 xl:w-80 shrink-0">
                              <select id="country" className="form-select text-sm py-2 w-full" required>
                                <option>United States</option>
                                <option>United Kingdom</option>
                                <option>Germany</option>
                                <option>Italy</option>
                              </select>
                            </div>
                          </div>
                          <div className="sm:flex items-start justify-between sm:space-x-4">
                            <label className="block text-sm leading-5 mt-2.5 text-foreground font-[550] text-left mb-1.5 sm:mb-0" htmlFor="comment">Anything else?</label>
                            <div className="sm:w-72 xl:w-80 shrink-0"><textarea id="comment" className="form-textarea text-sm py-2 w-full" rows={4} /></div>
                          </div>
                        </div>
                        <div className="mt-6 text-right">
                          <button className="btn-sm inline-flex items-center text-blue-50 bg-blue-500 hover:bg-blue-600 group shadow-xs">Submit the form</button>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
