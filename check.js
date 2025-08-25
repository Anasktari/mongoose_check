import mongoose from "mongoose";
const personSchema = mongoose.Schema({
    name: {
        type: String,
        required : true
    },
    age: Number,
    favoriteFoods: [String]
});

const Person = mongoose.model('Person', personSchema)

async function main() {
    await mongoose.connect('mongodb://localhost:27017/checkp')
    const person1 = new Person({
      name: 'anas',
      age: 25,
      favoriteFoods: ['pizza', 'sushi', 'chocolate'],
    })
    await person1.save()
    await Person.create([
     { name: 'anas', age: 21 },
     {name:'slim', favoriteFoods:['chapati','malfouf']}       
    ])
    const prs1 = await Person.findOne({ name: 'anas' })
    const prs2 = await Person.findById("68ac3b5816ee0008fadfd43a");
    prs2.favoriteFoods.push('mechwi')
    await prs.save()
    const prs = await Person.findOneAndUpdate( {name:'anas'}, {age : 22}, {new : true})
    await Person.findByIdAndDelete( '68ac3b5816ee0008fadfd43a')
    const prss = await Person.find().select({name: 1, _id: 0}).sort({name :1}).limit(3).exec()
    
    
    console.log(prss)
};

main().catch((err) => console.error(err));
