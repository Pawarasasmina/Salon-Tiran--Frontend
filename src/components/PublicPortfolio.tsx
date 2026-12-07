import {useEffect,useState} from 'react';
import {Link} from 'react-router-dom';
import {apiUrl} from '../lib/api';
type Item={id:string|number;title:string;category:string;description:string;imageUrl:string};
export default function PublicPortfolio({preview=false}:{preview?:boolean}){
 const [items,setItems]=useState<Item[]>([]),[loading,setLoading]=useState(true),[error,setError]=useState(false),[revision,retry]=useState(0);
 useEffect(()=>{let active=true;setLoading(true);setError(false);fetch(apiUrl('/api/portfolio')).then(async response=>{if(!response.ok)throw new Error();return response.json()}).then(body=>{if(active)setItems(body.data)}).catch(()=>{if(active)setError(true)}).finally(()=>{if(active)setLoading(false)});return()=>{active=false}},[revision]);
 if(loading)return <p className="content-note">Loading our work...</p>;
 if(error)return <div className="catalog-empty"><p>We could not load the gallery.</p><button className="button outline" onClick={()=>retry(value=>value+1)}>Try again</button></div>;
 if(!items.length)return <p className="content-note">Our latest salon work will be shared here soon.</p>;
 return <div className={preview?'work-strip':'masonry shell'}>{items.slice(0,preview?4:items.length).map((item,index)=>preview?<Link to="/work" className={`work-card w${index}`} key={item.id}><img src={item.imageUrl} alt={item.description||item.title} loading="lazy"/><div><span>{item.category}</span><h3>{item.title}</h3></div></Link>:<figure key={item.id} className={`tile tile-${index%5}`}><img src={item.imageUrl} alt={item.description||item.title} loading="lazy"/><figcaption><span>{item.category}</span><h3>{item.title}</h3></figcaption></figure>)}</div>
}
