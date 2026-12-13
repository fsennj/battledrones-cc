import {tr85m1,mli84m,tab77} from "./rumaenien-fahrzeugsilhouetten5.mjs";
import {kogalniceanu,rahova} from "./rumaenien-schiffsprofile.mjs";
import {watercraft} from "./europa-ost45-wasser.mjs";
import {landVehicle,aircraft} from "./europa-ost45-verkehr.mjs";
import {architecture,fieldKit,personnel} from "./europa-ost45-standort.mjs";
import {m62,ej575,unimog,fishHouse,anyksciai,dubingiai,dange,lietuvosAircraft,vilnius14tr,kursiuFerry,m113,punt,dreverna} from "./europa-ost45-litauen.mjs";
import {constantaLight,rudaria,surdesti,viscri,vaserStation,milaHouse} from "./europa-ost45-rumaenien-bauten.mjs";
import {cfr060,bucharestTram,aro240,dac665,smurd,tarom,is28} from "./europa-ost45-rumaenien-verkehr.mjs";
import {lotca,tomis} from "./europa-ost45-rumaenien-wasser.mjs";
import {blower,ropeBag,weatherScreen} from "./europa-ost45-rumaenien-geraete.mjs";
import {unimogBed,rigaSprinter,riga24,rigaT3,er2,chme3,balticAir,balticBlade} from "./europa-ost45-baltikum-verkehr.mjs";
import {mikel,araisi,courtyardGranary,skaras,aglona,rigaBuoy} from "./europa-ost45-lettland-bauten.mjs";
import {libava,grots,foros} from "./europa-ost45-lettland-wasser.mjs";
import {angLa,kura,margaret,mihkli,taebla} from "./europa-ost45-estland-bauten.mjs";
import {stockAnchor,quayRing} from "./estland-hafen5.mjs";
import {lembit} from "./estland-schiffsstudien5.mjs";
import {cv9035} from "./estland-fahrzeugstudien5.mjs";
import {estonian170,saab340,wilga} from "./europa-ost45-estland-luft.mjs";
import {fordson,kt4,flirt} from "./europa-ost45-estland-verkehr.mjs";
import {rannapaat,saaremaa,valvas} from "./europa-ost45-estland-wasser.mjs";
import {sarPatrol,ladderTruck} from "./europa-ost45-estland-rettung.mjs";
import {beșalma,butuceni,ungheniStation,ungheniSpan,barrier} from "./europa-ost45-moldau-bauten.mjs";
import {mercur,nistruBoat} from "./europa-ost45-moldau-wasser.mjs";
import {aksm,gaz66,moldAir,moldovanChme,moldovaVan,tractor50} from "./europa-ost45-moldau-verkehr.mjs";
import {avramovo,koprivshtitsa,etar,rila,chengene} from "./europa-ost45-bulgarien-bauten.mjs";
import {bd46,t6a2,bulgarianLorry,sofiaAmbulance,bulgarianAircraft} from "./europa-ost45-bulgarien-verkehr.mjs";
import {kaliakra,kiril,balchik} from "./europa-ost45-bulgarien-wasser.mjs";
import {minskTrolley,vl80,metro717,maz5335,uaz,belavia} from "./europa-ost45-belarussischer-verkehr.mjs";
import {zelenets,iserna,relayCabin,zhlobinSpan,pinskStation,sheetDam} from "./europa-ost45-belarus-bauten.mjs";
import {pinsk,minskTug,hydroLaunch,belarusKayak,pare} from "./europa-ost45-belarus-wasser.mjs";
import {haghpat,hayravank,sanahin,hrazdan,aragats} from "./europa-ost45-armenien-bauten.mjs";
import {yerevanMetro,yerevanBus,vl10,mountainLandRover,sevanRaft,armenianLight,flyone} from "./europa-ost45-armenien-verkehr.mjs";
import {georgianKiss} from "./europa-ost45-nahverkehr.mjs";
import {gilavar,socar,zarifa,caspianTanker} from "./europa-ost45-kaspi-wasser.mjs";
import {az8a,azal,bakuBus,bakuMetro,kamazCanvas} from "./europa-ost45-kaspi-verkehr.mjs";
import {shirvan,gurgan,sheki,bakuStation} from "./europa-ost45-aserbaidschan-bauten.mjs";
import {greifswald,akhtiar,touristLaunch,tmetro,kolchida,delica,groomer,georgianAir,oda,gergeti,altihut,mtkvari} from "./europa-ost45-georgien.mjs";
import {btr80,mi17} from "./kasachstan-aussenformen5.mjs";
import {saryFacade} from "./kasachstan-bauform5.mjs";
import {an24,k700} from "./kasachstan-verkehr5.mjs";
import {shu,lakeSkiff,kz8,tulpar,kirovets,astana,iliKayak,steppeSignal} from "./europa-ost45-kasachstan.mjs";
import {riverFoil,adzhigol,chaika,ruslan,bonnetTruck,redTatra,kyivMetro,bogdan,pilotLaunch,an72} from "./europa-ost45-schwarzmeer-verkehr.mjs";
import {ushok,lutsk,khata,vilshana,yaremche,kizhi,kokuy,oshevnev,baltiysk,vorobi} from "./europa-ost45-schwarzmeer-bauten.mjs";
import {vityaz,metroE,maz525,po2,aeroflot,redBuoy} from "./europa-ost45-russland.mjs";

const ukrainian={hydrofoil:riverFoil,tug:adzhigol,rowing:chaika,launch:pilotLaunch,lorry:bonnetTruck,tipper:bonnetTruck,tram:redTatra,
  diesel:chme3,metro:kyivMetro,trolley:bogdan,heavyjet:ruslan,overwing:an72,biplane:bulgarianAircraft,church:ushok,keep:lutsk,windmill:vilshana,
  timber:khata,stationhouse:yaremche,fan:blower,dam:sheetDam};
const russian={hydrofoil:riverFoil,research:vityaz,metro:metroE,minehaul:maz525,tractor:kirovets,tipper:bonnetTruck,tram:redTatra,electric:vl80,heavyjet:ruslan,biplane:po2,trijet:aeroflot,airliner:aeroflot,
  trainer:lietuvosAircraft,church:kizhi,keep:kokuy,timber:oshevnev,lighttower:baltiysk,signalbox:relayCabin,slip:vorobi,screen:weatherScreen,buoy:redBuoy};

const kazakh={apc:btr80,mi8:mi17,tanker:caspianTanker,ferry:zarifa,tug:foros,trawler:lakeSkiff,kayak:iliKayak,electric:kz8,emu:tulpar,lorry:kamazCanvas,
  tractor:k700,turboprop:an24,airliner:astana,regional:astana,biplane:bulgarianAircraft,trainer:lietuvosAircraft,stationhouse:saryFacade,granary:shu,
  slip:chengene,signalbox:steppeSignal,screen:weatherScreen,dam:sheetDam};

const georgian={ferry:greifswald,tug:akhtiar,trawler:tomis,raft:sevanRaft,rowing:touristLaunch,electric:vl10,metro:tmetro,
  lorry:kolchida,diesel:chme3,suv:delica,snowcat:groomer,airliner:georgianAir,biplane:bulgarianAircraft,trainer:lietuvosAircraft,
  church:gergeti,timber:oda,mill:mtkvari,lodge:altihut,slip:chengene,rope:ropeBag};

import {matador} from "./aserbaidschan-nacharbeit5.mjs";

import {bakuPanther} from "./aserbaidschan-flughafen.mjs";

import {fhnMi17} from "./aserbaidschan-see-luft5.mjs";

const azerbaijani={mi8:fhnMi17,apc:matador,fire:bakuPanther,ferry:zarifa,tanker:caspianTanker,tug:socar,research:gilavar,trawler:tomis,bus:bakuBus,metro:bakuMetro,emu:georgianKiss,
  electric:az8a,lorry:kamazCanvas,airliner:azal,regional:azal,heavyjet:azal,trainer:lietuvosAircraft,biplane:bulgarianAircraft,
  dome:shirvan,lighttower:gurgan,granary:sheki,stationhouse:bakuStation,slip:chengene,screen:weatherScreen};

const armenian={rowing:rannapaat,raft:sevanRaft,trolley:yerevanBus,metro:yerevanMetro,electric:vl10,lorry:gaz66,suv:uaz,medvan:mountainLandRover,
  bulldozer:balticBlade,airliner:flyone,trainer:lietuvosAircraft,biplane:bulgarianAircraft,light:armenianLight,
  church:haghpat,chapel:hayravank,bridge:sanahin,lodge:aragats,stationhouse:hrazdan,rope:ropeBag,fan:blower};

const belarusian={liner:pinsk,tug:minskTug,kayak:belarusKayak,rowing:pare,launch:hydroLaunch,trolley:minskTrolley,lorry:maz5335,electric:vl80,
  metro:(f,row)=>metro717(f,row),suv:uaz,trijet:belavia,airliner:belavia,biplane:lietuvosAircraft,trainer:lietuvosAircraft,windmill:zelenets,timber:iserna,
  signalbox:relayCabin,bridge:zhlobinSpan,slip:pinskStation,fan:blower,dam:sheetDam,screen:weatherScreen};

const bulgarian={electric:bd46,tram:t6a2,lorry:bulgarianLorry,medvan:sofiaAmbulance,ladder:ladderTruck,biplane:bulgarianAircraft,airliner:bulgarianAircraft,
  schooner:kaliakra,research:kiril,trawler:balchik,stationhouse:avramovo,tower:rila,mill:etar,timber:koprivshtitsa,slip:chengene,fan:blower};

const moldovan={tug:mercur,liner:nistruBoat,rowing:lotca,trolley:aksm,diesel:moldovanChme,lorry:gaz66,medvan:moldovaVan,tractor:tractor50,
  airliner:moldAir,regional:moldAir,mi8:moldAir,windmill:beșalma,timber:butuceni,stationhouse:ungheniStation,bridge:ungheniSpan,dam:barrier};

const estonian={sub:lembit,ifv:cv9035,patrol:valvas,ferry:saaremaa,rowing:rannapaat,lorry:unimogBed,tram:kt4,emu:flirt,
  suv:sarPatrol,ladder:ladderTruck,tractor:fordson,regional:estonian170,turboprop:saab340,light:wilga,keep:margaret,windmill:angLa,timber:kura,
  granary:mihkli,signalbox:taebla,screen:weatherScreen,fan:blower,anchor:stockAnchor,lifering:quayRing};

const latvian={schooner:libava,trawler:grots,tug:foros,lorry:unimogBed,trolley:riga24,tram:rigaT3,emu:er2,diesel:chme3,medvan:rigaSprinter,
  bulldozer:balticBlade,airliner:balticAir,trijet:balticAir,trainer:balticAir,mi8:balticAir,windmill:araisi,lighttower:mikel,granary:courtyardGranary,
  timber:skaras,stationhouse:aglona,buoy:rigaBuoy};

const romanian={tank:tr85m1,ifv:mli84m,apc:tab77,monitor:kogalniceanu,patrol:rahova,lighttower:constantaLight,mill:rudaria,church:surdesti,fort:viscri,stationhouse:vaserStation,slip:milaHouse,
  electric:cfr060,tram:bucharestTram,suv:aro240,lorry:dac665,medvan:smurd,turboprop:tarom,glider:is28,rowing:lotca,trawler:tomis,
  fan:blower,rope:ropeBag,screen:weatherScreen};

const builders={
  Wasserfahrzeuge:watercraft,Radfahrzeuge:landVehicle,Kettenfahrzeuge:landVehicle,
  Flugzeuge:aircraft,Hubschrauber:aircraft,Gebäude:architecture,Figuren:personnel,"Geräte und Systeme":fieldKit
};
export function build(f,row){
  const kind=row.id.slice("studie-".length);
  const lithuanian={diesel:m62,emu:ej575,trolley:vilnius14tr,lorry:unimog,timber:fishHouse,stationhouse:anyksciai,trawler:dubingiai,launch:dange,
    biplane:lietuvosAircraft,trainer:lietuvosAircraft,light:lietuvosAircraft,ferry:kursiuFerry,ifv:m113,rowing:punt,slip:dreverna};
  const local={RO:romanian,LT:lithuanian,LV:latvian,EE:estonian,MD:moldovan,BG:bulgarian,BY:belarusian,AM:armenian,AZ:azerbaijani,GE:georgian,KZ:kazakh,UA:ukrainian,RU:russian};
  const builder=local[row.country]?.[kind]||builders[row.category];
  builder(f,row,kind);
}

