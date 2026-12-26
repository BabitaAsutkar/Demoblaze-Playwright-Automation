import dotenv from 'dotenv';
dotenv.config({path: `./env/.env.${process.env.ENV}`});
export class configReader{
    static url=configReader.getEnv('URL');
    static user=configReader.getEnv("USERNAME");
    static password=configReader.getEnv("PASSWORD");


    static getEnv(key){
        const value= process.env[key];
        if(!value){
            throw new Error(`Environment variable ${key} is not defined in .env`);

        }
        return value;
    }
}