import {createContext,useCallback,useContext,useEffect,useRef,useState,type ReactNode} from 'react';
import {apiUrl} from './api';
export type LoyaltyStatus={enabled:boolean;pointsPerThousand?:number;rewardPoints?:number;rewardName?:string};
const Context=createContext<{status:LoyaltyStatus;revision:number;refresh:()=>Promise<void>}>({status:{enabled:false},revision:0,refresh:async()=>{}});
export function LoyaltyProvider({children}:{children:ReactNode}){
 const requestRevision=useRef(0);
 const [status,setStatus]=useState<LoyaltyStatus>({enabled:false}),[revision,setRevision]=useState(0);
 const refresh=useCallback(async()=>{const request=++requestRevision.current;try{const response=await fetch(apiUrl('/api/loyalty/status'),{credentials:'include',cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw new Error();const body=await response.json();if(request!==requestRevision.current)return;setStatus(body.data?.enabled?body.data:{enabled:false})}catch{if(request!==requestRevision.current)return;setStatus({enabled:false})}setRevision(value=>value+1)},[]);
 useEffect(()=>{void refresh();const timer=window.setInterval(()=>{if(document.visibilityState==='visible')void refresh()},15000),update=()=>void refresh();window.addEventListener('focus',update);window.addEventListener('loyalty-changed',update);document.addEventListener('visibilitychange',update);return()=>{clearInterval(timer);window.removeEventListener('focus',update);window.removeEventListener('loyalty-changed',update);document.removeEventListener('visibilitychange',update)}},[refresh]);
 return <Context.Provider value={{status,revision,refresh}}>{children}</Context.Provider>
}
export const useLoyalty=()=>useContext(Context);
export type LoyaltyMember={id:string;name:string;phone:string;email:string;points:number;earnedPoints:number;visits:number;eligibleSpend:number;rewardsRedeemed:number};
