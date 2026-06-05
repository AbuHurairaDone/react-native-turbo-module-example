import React, { useEffect } from 'react'
import { View, Text } from 'react-native'
import NativeCalculator  from './specs/NativeCalculator'

export default function App() {
  const [addResult, setAddResult] = React.useState(0);
  
  //sync call
  const subResult = NativeCalculator.sub(3,1)

  // async call 
  const getAdditionResult = async () => {
    try{
          const res = await NativeCalculator.add(1,2);
          setAddResult(res);
    }catch(e){
      console.log(e);
    }
  }

  useEffect(()=>{
    getAdditionResult();
  },[])

  return (
    <View style={{flex:1, paddingTop:40, justifyContent:'flex-start', alignItems:'center', backgroundColor:'#fff'}}>
      <Text>Calculator</Text>
      <Text>{addResult}</Text>
      <Text>{subResult}</Text>
    </View>
  )
}