import Classes from './MealsSummary.module.css';

const MealsSummary = () =>{
  return (
    <section className={Classes.summary}>
        <h2>Delicious Food, Delivered To You</h2>
        <p>
            Choose your favorite Ethiopian meal from our broad selection of available meals 
            and enjoy a delicious lunch or dinner at home.
        </p>
        <p>
            All our meals are cooked with high-quality ingredients, just-in-time and
            of course by expereinced chefs😎.
        </p>
    </section>
  )
};

export default MealsSummary;