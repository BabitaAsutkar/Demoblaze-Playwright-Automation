import dotenv from 'dotenv';
const envName = process.env.ENV || 'QA';
dotenv.config({path: `./env/.env.${process.env.ENV}`});
export class configReader{
    static url=configReader.getEnv('URL');
    static user=configReader.getEnv("USERNAME");
    static password=configReader.getEnv("PASSWORD");


    /*static getEnv(key){
        const value= process.env[key];
        if(!value){
            throw new Error(`Environment variable ${key} is not defined in .env`);
      }
       return value;
    }*/
    static getEnv(key) {
        const defaults = {
            URL: 'https://demoblaze.com',
            USERNAME: 'RCB Asutkar',
            PASSWORD: '12345'
        };

        const value = process.env[key] || defaults[key];
        if (!value) {
            throw new Error(`Environment variable ${key} is not defined in .env`);
        }
        return value;
    }

}