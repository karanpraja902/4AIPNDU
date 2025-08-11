import { getTemporaryAccessToken } from '@/actions/getTemporaryAccessTokens'
import SchematicEmbed  from './SchematicEmbed';
import React from 'react'

async function SchematicComponent({componentId}:{componentId:string}) {
  if(!componentId)
  {
    return null 
  }
  const accessToken= await getTemporaryAccessToken()
  console.log("accessToke:"+accessToken)

  if(!accessToken){
    throw new Error("Failed to get access token for Schematic component");
  }
  return <SchematicEmbed accessToken={accessToken} componentId={componentId} />
  
}

export default SchematicComponent
