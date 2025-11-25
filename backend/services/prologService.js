const pl = require("tau-prolog");
const fs = require("fs");
const path = require("path");

// Load Tau Prolog modules
require("tau-prolog/modules/lists.js")(pl);
const filePath = path.join(__dirname, 'restaurant.pl');

const prologService = async () => {

  const session = pl.create(10000);

  try {
    const data = fs.readFileSync(filePath, 'utf-8')
    return new Promise((resolve, reject) => {
      session.consult(data, {
        success: () => resolve(session),
        error: (err) => reject(err)
      })
    })
  } catch (err) {
    console.log(err);
  }

}

const queryProlog = async (userQuery) => {
  const session = await prologService();

  try {
    const query = await new Promise((resolve, reject) => {
      session.query(userQuery, {
        success: (goal) => {
          resolve(goal);
        },
        error: (err) => {
          reject(err);
          console.log(err);
        }
      })
    })
  }catch (err) {
    console.log('error');
  }

  try {
    const ans = await new Promise((resolve, reject) => {
      const answers = [];

      const getNext = () => {
        session.answer({
            success: (answer) => {
              answers.push(answer.links.Restaurant.id);
              getNext()
            },
            error: (err) => {
              reject(err);
            },
            fail: () => {
              resolve(answers)
            },
            limit: () => {
              resolve(answers)
            }
          })
      }
      getNext();
    })

    console.log(ans);
    return ans;
  }catch(err) {
    console.log(err);
  }
  
}

module.exports = {
  prologService,
  queryProlog
}