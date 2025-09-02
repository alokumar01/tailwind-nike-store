
import {offer} from '../assets/images'
import Button from '../Components/Button'

const SpecialOffer = () => {
  return (
    <section className="flex justify-wrap items-center max-xl:flex-col-reverse gap-10 max-container ">
      <div className="flex-1">
        <img src={offer} width={773} height={687} className="object-contain w-full"  />
      </div>

      <div className='flex flex-1 flex-col'>
        <h2 className="font-palanquin text-4xl capitalize font-bold lg:max-w-lg">
          <span className="text-coral-red">Special</span> Offer 
        </h2>
        <p className="mt-4 lg:max-w-lg info-text">Embark on a shopping your experience with unbeatable deals. From premier selections to incredible savings, we offer unparalled value that sets up apart</p>
        <p className="mt-6 lg:max-w-lg info-text">
         Lorem ipsum dolor sit amet, consectetur adipisicing elit. Veniam quae dolorem incidunt blanditiis expedita illo, modi consectetur nulla officia earum!
        </p>

        <div className="mt-11 flex flex-wrap gap-4">
          <Button label="View details" />
          <Button label="Learn more" backgroundColor="bg-white" borderColor="border-slate-gray" textColor="text-slate-gray" />
        </div>
      </div>
    </section>
  )
}

export default SpecialOffer;