import Image from 'next/image';

export function Section01(){
  return (
    <section>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="py-12 md:py-28 md:pb-20">
          <div className="max-w-sm mx-auto grid gap-12 md:grid-cols-3 md:-mx-9 md:gap-0 items-start md:max-w-none">
            <div className="relative md:px-9 after:hidden md:after:block after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2 after:w-px after:h-16 after:bg-slate-200 last:after:hidden" data-aos="fade-up">
              <div className="mb-3">
                <svg width="56" height="56" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient x1="50%" y1="100%" x2="50%" y2="0%" id="a"><stop stopColor="#2563EB" offset="0%"/><stop stopColor="#3B82F6" offset="100%"/></linearGradient></defs><g fillRule="nonzero" fill="none"><path d="M43.443 49.745a1.028 1.028 0 0 1-.262-.019l-23.5-4.9a1 1 0 0 1-.775-1.186l6.2-29.352a1.006 1.006 0 0 1 1.182-.773l23.42 4.885a1 1 0 0 1 .776 1.183l-6.12 29.37a1 1 0 0 1-.921.795v-.003Z" fill="#7DD3FC"/><path d="M25 32H1a1 1 0 0 1-1-1V1a1 1 0 0 1 1-1h24a1 1 0 0 1 1 1v30a1 1 0 0 1-1 1ZM8 15.25l3.5 4 6.5-6.5-1-.75-5.5 4.25-2.5-2-1 1Z" fill="url(#a)" style={{mixBlendMode:'multiply'}} transform="translate(6 6)"/></g></svg>
              </div>
              <h4 className="text-xl font-bold mb-1">Create custom cards</h4>
              <p className="text-slate-500">Create cards that work exactly as you configured them. Make real-time decisions on charges and spendings.</p>
            </div>
            <div className="relative md:px-9 after:hidden md:after:block after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2 after:w-px after:h-16 after:bg-slate-200 last:after:hidden" data-aos="fade-up" data-aos-delay="100">
              <div className="mb-3"><svg width="56" height="56" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient x1="50%" y1="100%" x2="50%" y2="0%" id="a"><stop stopColor="#2563EB" offset="0%"/><stop stopColor="#3B82F6" offset="100%"/></linearGradient></defs><g fillRule="nonzero" fill="none"><path d="m19.93 36.705-9.769-20.03c-.208-.426.026-.966.523-1.209L39.446 1.438c.497-.242 1.066-.094 1.274.332l9.77 20.03c.207.427-.026.967-.523 1.21L21.205 37.036c-.497.243-1.067.094-1.274-.332Zm2.395-22.466-7.19 3.507.876 1.798 7.19-3.507-.876-1.798Z" fill="#7DD3FC"/><path d="M32 46V12h5.143c.474 0 .857.447.857 1v32c0 .553-.383 1-.857 1H32Zm-2 0H14.857c-.474 0-.857-.447-.857-1V13c0-.553.383-1 .857-1H30v34ZM18 34v8h2v-8h-2Z" fill="url(#a)" style={{mixBlendMode:'multiply'}} transform="rotate(64 19.372 32.782)"/></g></svg></div>
              <h4 className="text-xl font-bold mb-1">Create custom cards</h4>
              <p className="text-slate-500">Create cards that work exactly as you configured them. Make real-time decisions on charges and spendings.</p>
            </div>
            <div className="relative md:px-9 after:hidden md:after:block after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2 after:w-px after:h-16 after:bg-slate-200 last:after:hidden" data-aos="fade-up" data-aos-delay="200">
              <div className="mb-3"><svg width="56" height="56" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient x1="50%" y1="100%" x2="50%" y2="0%" id="a"><stop stopColor="#2563EB" offset="0%"/><stop stopColor="#3B82F6" offset="100%"/></linearGradient></defs><g fillRule="nonzero" fill="none"><path d="M30.22 38.065h-26a1 1 0 0 1-1-1v-32a1 1 0 0 1 1-1h26a1 1 0 0 1 1 1v32a1 1 0 0 1-1 1Zm-19-24v2h7v-2h-7Zm3 6v2h10v-2h-10Zm-3 6v2h7v-2h-7Z" fill="#7DD3FC"/><path d="m51.585 50.536-25.984.907a1 1 0 0 1-1.034-.964l-1.117-31.98a1 1 0 0 1 .965-1.035l25.984-.907a1 1 0 0 1 1.034.964l1.117 31.98a1 1 0 0 1-.965 1.035ZM40.337 38.061l3.832-4.11a.843.843 0 0 0-.042-1.192l-4.11-3.833-1.15 1.235 3.492 3.256-3.257 3.493 1.235 1.15Zm-4.97.173L36.518 37l-3.492-3.257 3.256-3.492-1.234-1.151-3.832 4.11a.843.843 0 0 0 .041 1.192l4.11 3.832Z" fill="url(#a)" style={{mixBlendMode:'multiply'}}/></g></svg></div>
              <h4 className="text-xl font-bold mb-1">Create custom cards</h4>
              <p className="text-slate-500">Create cards that work exactly as you configured them. Make real-time decisions on charges and spendings.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Section02(){
  return (
    <section data-aos-id-2="">
      <div className="relative max-w-7xl mx-auto">
        <div className="absolute inset-0 rounded-tr-[100px] mb-24 md:mb-0 bg-slate-800 pointer-events-none -z-10" aria-hidden="true" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="pt-12 md:py-20">
            <div className="relative max-w-xl mx-auto md:max-w-none text-center md:text-left">
              <div className="md:max-w-lg">
                <h2 className="h2 text-white mb-4" data-aos="fade-up" data-aos-anchor="[data-aos-id-2]" data-aos-delay="100">
                  Build a flexible card program for your business needs
                </h2>
                <p className="text-lg text-slate-400 mb-8" data-aos="fade-up" data-aos-anchor="[data-aos-id-2]" data-aos-delay="200">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua minim veniam, quis nostrud exercitation.
                </p>
                <div className="max-w-xs mx-auto sm:max-w-none mb-8" data-aos="fade-up" data-aos-anchor="[data-aos-id-2]" data-aos-delay="300">
                  <div>
                    <a className="btn-sm inline-flex items-center text-blue-50 bg-blue-500 hover:bg-blue-600 group shadow-xs" href="/apply">
                      Get your card
                      <span className="tracking-normal text-sky-300 group-hover:translate-x-0.5 transition-transform duration-150 ease-in-out ml-2">
                        <svg className="fill-current" width={12} height={10} xmlns="http://www.w3.org/2000/svg"><path d="M1 6.002h7.586L6.293 8.295a1 1 0 1 0 1.414 1.414l4-4a1 1 0 0 0 0-1.416l-4-4a1 1 0 0 0-1.414 1.416l2.293 2.293H1a1 1 0 1 0 0 2Z" /></svg>
                      </span>
                    </a>
                  </div>
                </div>
                <div className="flex max-w-md mx-auto md:mx-0 text-left" data-aos="fade-up" data-aos-anchor="[data-aos-id-2]" data-aos-delay="300">
                  <Image className="rounded-full self-start shrink-0 mr-3" src={'/images/quote-author-01.jpg'} width={32} height={32} alt="Quote author 01" />
                  <div>
                    <blockquote className="text-slate-400 m-0">
                      “ We know the card market very well and this product provides the speed, flexible account model and API-first approach that no one else can. ”
                    </blockquote>
                  </div>
                </div>
              </div>
              <div className="md:absolute md:left-[412px] md:top-0 -mb-12 mt-8 md:mt-36 md:mb-0">
                <div className="relative -mx-16 md:mx-0">
                  <Image className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 mt-16 md:mt-0 pointer-events-none -z-10 max-w-none mix-blend-lighten" src={'/images/cards-illustration.svg'} alt="Cards illustration" aria-hidden="true" />
                  <div data-aos="fade-up" data-aos-anchor="[data-aos-id-2]">
                    <Image src={'/images/features-02.png'} className="md:max-w-none md:rotate-[48deg]" width={775} alt="Features 01" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
