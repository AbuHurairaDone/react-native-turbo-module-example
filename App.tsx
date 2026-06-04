import React, { useEffect } from 'react'
import { View, Text } from 'react-native'
import NativeCalculator  from './specs/NativeCalculator'

export default function App() {
  const [addResult, setAddResult] = React.useState(0);
  const [subResult, setSubResult] = React.useState(0);

  const getAdditionResult = async () => {
    try{
          const res = await NativeCalculator.add(1,2);
          setAddResult(res);
    }catch(e){
      console.log(e);
    }
  }
   const getSubResult = async () => {
    try{
          const res = await NativeCalculator.sub(3,1);
          setSubResult(res);
    }catch(e){
      console.log(e);
    }
  }

  useEffect(()=>{
    getAdditionResult();
    getSubResult();
  },[])

  return (
    <View style={{flex:1, paddingTop:40, justifyContent:'flex-start', alignItems:'center', backgroundColor:'#fff'}}>
      <Text>Calculator</Text>
      <Text>{addResult}</Text>
      <Text>{subResult}</Text>
    </View>
  )
}