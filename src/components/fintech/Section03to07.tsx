import Image from 'next/image';

export function Section03(){
  return (
    <section className="mt-12 md:mt-20" data-aos-id-3>
      <div className="relative max-w-7xl mx-auto">
        <div className="absolute inset-0 rounded-tl-[100px] mb-24 md:mb-0 bg-gradient-to-b from-slate-100 pointer-events-none -z-10" aria-hidden="true" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="pb-6 pt-12 md:pt-20">
            <div className="relative max-w-xl mx-auto md:max-w-none text-center md:text-left flex flex-col md:flex-row items-center justify-end">
              <div className="w-[512px] max-w-full shrink-0 md:order-1">
                <h2 className="h2 mb-4" data-aos="fade-up" data-aos-anchor="[data-aos-id-3]" data-aos-delay="100">Spend your money everwhere, pay anyone effortlessy</h2>
                <p className="text-lg text-slate-500 mb-8" data-aos="fade-up" data-aos-anchor="[data-aos-id-3]" data-aos-delay="200">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua minim veniam, quis nostrud exercitation.</p>
                <div className="max-w-xs mx-auto sm:max-w-none mb-8" data-aos="fade-up" data-aos-anchor="[data-aos-id-3]" data-aos-delay="300">
                  <div>
                    <a className="btn-sm inline-flex items-center text-blue-50 bg-blue-500 hover:bg-blue-600 group shadow-xs" href="/apply">
                      Get your card
                      <span className="tracking-normal text-sky-300 group-hover:translate-x-0.5 transition-transform duration-150 ease-in-out ml-2"><svg className="fill-current" width="12" height="10" xmlns="http://www.w3.org/2000/svg"><path d="M1 6.002h7.586L6.293 8.295a1 1 0 1 0 1.414 1.414l4-4a1 1 0 0 0 0-1.416l-4-4a1 1 0 0 0-1.414 1.416l2.293 2.293H1a1 1 0 1 0 0 2Z" /></svg></span>
                    </a>
                  </div>
                </div>
                <div className="flex max-w-md mx-auto md:mx-0 text-left" data-aos="fade-up" data-aos-anchor="[data-aos-id-3]" data-aos-delay="300">
                  <Image className="rounded-full self-start shrink-0 mr-3" src={'/images/quote-author-02.jpg'} width={32} height={32} alt="Quote author 02" />
                  <div>
                    <blockquote className="text-slate-500 m-0">“ We know the card market very well and this product provides the speed, flexible account model and API-first approach that no one else can. ”</blockquote>
                  </div>
                </div>
              </div>
              <div className="w-full max-w-sm md:max-w-none md:mr-8 mt-8 md:mt-0">
                <div className="relative -mx-8 md:mx-0">
                  <Image src={'/images/features-03.png'} className="md:max-w-none" width={496} height={496} alt="Features 03" data-aos="fade-up" data-aos-anchor="[data-aos-id-3]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Section04(){
  return (
    <section className="mt-6" data-aos-id-4>
      <div className="relative max-w-7xl mx-auto">
        <div className="absolute inset-0 rounded-tr-[100px] mb-24 md:mb-0 border-2 border-slate-100 pointer-events-none -z-10" aria-hidden="true" />
        <div className="absolute inset-0 rounded-tr-[100px] mb-24 md:mb-0 bg-gradient-to-t from-white pointer-events-none -z-10" aria-hidden="true" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="py-12 md:py-20">
            <div className="relative max-w-xl mx-auto md:max-w-none text-center md:text-left flex flex-col md:flex-row items-center">
              <div className="w-[512px] max-w-full shrink-0">
                <h2 className="h2 mb-4" data-aos="fade-up" data-aos-anchor="[data-aos-id-4]" data-aos-delay="100">Get cashback rewards on your favourite brands</h2>
                <p className="text-lg text-slate-500 mb-6" data-aos="fade-up" data-aos-anchor="[data-aos-id-4]" data-aos-delay="200">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                <div className="sm:columns-2 mb-8 space-y-8 sm:space-y-0" data-aos="fade-up" data-aos-anchor="[data-aos-id-4]" data-aos-delay="300">
                  <div>
                    <h5 className="font-bold mb-5">Physical Stores</h5>
                    <ul className="inline-flex flex-col text-slate-500 space-y-2.5">
                      <li className="flex items-center"><span className="shrink-0 mr-3 w-5 h-5 rounded-full bg-blue-100" /> <span>Starbucks</span></li>
                      <li className="flex items-center"><span className="shrink-0 mr-3 w-5 h-5 rounded-full bg-blue-100" /> <span>Tesco</span></li>
                      <li className="flex items-center"><span className="shrink-0 mr-3 w-5 h-5 rounded-full bg-blue-100" /> <span>American Eagle</span></li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-bold mb-5">Online Stores</h5>
                    <ul className="inline-flex flex-col text-slate-500 space-y-2.5">
                      <li className="flex items-center"><span className="shrink-0 mr-3 w-5 h-5 rounded-full bg-blue-100" /> <span>Amazon Prime</span></li>
                      <li className="flex items-center"><span className="shrink-0 mr-3 w-5 h-5 rounded-full bg-blue-100" /> <span>Booking.com</span></li>
                      <li className="flex items-center"><span className="shrink-0 mr-3 w-5 h-5 rounded-full bg-blue-100" /> <span>Netflix</span></li>
                    </ul>
                  </div>
                </div>
                <div className="max-w-xs mx-auto sm:max-w-none" data-aos="fade-up" data-aos-anchor="[data-aos-id-4]" data-aos-delay="300">
                  <div>
                    <a className="btn-sm inline-flex items-center text-blue-50 bg-blue-500 hover:bg-blue-600 group shadow-xs" href="/apply">
                      Get your card
                      <span className="tracking-normal text-sky-300 group-hover:translate-x-0.5 transition-transform duration-150 ease-in-out ml-2"><svg className="fill-current" width="12" height="10" xmlns="http://www.w3.org/2000/svg"><path d="M1 6.002h7.586L6.293 8.295a1 1 0 1 0 1.414 1.414l4-4a1 1 0 0 0 0-1.416l-4-4a1 1 0 0 0-1.414 1.416l2.293 2.293H1a1 1 0 1 0 0 2Z" /></svg></span>
                    </a>
                  </div>
                </div>
              </div>
              <div className="w-full max-w-sm md:max-w-none md:ml-8 mt-8 md:mt-0">
                <div className="relative -mx-8 md:mx-0">
                  <Image src={'/images/features-04.png'} className="md:max-w-none ml-auto" width={496} height={496} alt="Features 04" data-aos="fade-up" data-aos-anchor="[data-aos-id-4]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Section05(){
  return (
    <section>
      <div className="relative max-w-7xl mx-auto">
        <div className="absolute inset-0 rounded-tr-[100px] bg-gradient-to-tr from-blue-600 to-blue-500 pointer-events-none -z-10" aria-hidden="true" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="py-12 md:py-20">
            <div className="relative max-w-xl mx-auto md:max-w-none text-center md:text-left">
              <div className="md:max-w-3xl mb-12 md:mb-20" data-aos="fade-up">
                <h2 className="h2 text-white mb-4">Get started in minutes and connect all your accounts in one place</h2>
                <p className="text-lg text-blue-200 mb-8">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
              </div>
              <div className="flex justify-center mb-6" data-aos="fade-up" data-aos-delay="100">
                <div className="relative">
                  <Image className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 pointer-events-none -z-10 max-w-none mix-blend-lighten" src={'/images/logos-illustration.svg'} alt="Logos illustration" aria-hidden="true" />
                  <Image src={'/images/logos.png'} width={720} height={283} alt="Logos" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Section07(){
  return (
    <section>
      <div className="relative max-w-7xl mx-auto">
        <div className="absolute inset-0 rounded-tr-[100px] mb-24 md:mb-0 border-2 border-slate-100 pointer-events-none -z-10" aria-hidden="true" />
        <div className="absolute inset-0 rounded-tr-[100px] mb-24 md:mb-0 bg-gradient-to-t from-white pointer-events-none -z-10" aria-hidden="true" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="py-12 md:py-20">
            <div className="relative max-w-xl mx-auto md:max-w-none text-center md:text-left">
              <div className="md:max-w-3xl mb-12 md:mb-20" data-aos="fade-up">
                <h2 className="h2 mb-4">Get the only custom super card you'll ever need</h2>
                <p className="text-lg text-slate-500 mb-8">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
