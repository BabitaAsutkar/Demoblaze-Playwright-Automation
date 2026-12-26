import {test} from '@playwright/test';
import {configReader} from "../utils/ReadConfigUtil.js";
test('EnvTest',async ({page})=>{

    
  //  console.log(process.env.URL);
    //console.log(process.env.USERNAME);
    //console.log(process.env.PASSWORD);
    console.log(configReader.url);
    console.log(configReader.user);
    console.log(configReader.password);


})