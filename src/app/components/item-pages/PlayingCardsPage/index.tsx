import React from 'react'
import styled from 'styled-components'

import Header from 'components/item-pages/parts/Header'
import Footer from 'components/item-pages/parts/Footer'
import Padding from 'components/item-pages/parts/Padding'
import Title from 'components/item-pages/parts/Title'
import Content from 'components/item-pages/parts/Content'
import {ItemPageProps} from 'components/item-pages/types'
import ActionButton from 'components/ActionButton'
import useStores from 'hooks/useStores'
import PlayingCard from './PlayingCard'
import playingCards1Imgs from './playing-cards-row1.png'
import playingCards4Imgs from './playing-cards-row4.png'
import playingCards5Imgs from './playing-cards-row5.png'
import playingCards6Imgs from './playing-cards-row6.png'
import playingCards7Imgs from './playing-cards-row7.png'
import playingCards8Imgs from './playing-cards-row8.png'
import playingCards9Imgs from './playing-cards-row9.png'
import playingCards10Imgs from './playing-cards-row10.png'
import playingCards11Imgs from './playing-cards-row11.png'
import playingCardsXImgs from './playing-cards-unusual.png'

interface Data {
  p1: string
  p2: string
  imgTitle: string
}

const Container = styled.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  margin-bottom: 1em;
`

const Figure = styled.figure`
  max-width: 100% !important;
`

const PlayingCardsPage: React.FunctionComponent<ItemPageProps> = ({className, item, onClose}) => {
  const {i18nStore} = useStores()
  return (
    <Padding>
      <Header>
        <Title>{item.name}</Title>
      </Header>
      <Content className={className}>
        <p>{(item.data as Data).p2}</p>
        <p>{(item.data as Data).p1}</p>
        <Figure>
          <Container>
            {/* unusual */}
            <PlayingCard
              href="http://a.trionfi.eu/WWPCM/decks02/d00435/d00435.htm"
              title="Pokemon"
              x={4239}
              y={0}
              width={418}
              height={656}
              imgs={playingCardsXImgs}
            />
            <PlayingCard
              href="https://www.wopc.co.uk/russia/rokoko"
              title="Рококо"
              x={4167}
              y={1449}
              width={547}
              height={836}
              imgs={playingCardsXImgs}
            />
            <PlayingCard
              href="https://dama-pik.com.ua/cards/russian-motifs/igralnye-karty-vysshiy-sort-russkiy-stil/"
              title="Русский стиль"
              x={3561}
              y={1449}
              width={605}
              height={966}
              imgs={playingCardsXImgs}
            />
            <PlayingCard
              href="https://www.wopc.co.uk/russia/lubok-playing-cards"
              title="Лубочные"
              x={2956}
              y={1449}
              width={605}
              height={966}
              imgs={playingCardsXImgs}
            />

            <PlayingCard
              href="https://playingarts.com/special"
              title="Playing Arts: Special Edition"
              x={12}
              y={0}
              width={751}
              height={1024}
              imgs={playingCards1Imgs}
            />
            <PlayingCard title="Царик Филипп №2" x={764} y={0} width={728} height={1035} imgs={playingCards1Imgs} />
            <PlayingCard
              href="https://www.wopc.co.uk/russia/russian-opera-scenes"
              title="Оперные (репринт)"
              x={1492}
              y={0}
              width={708}
              height={1040}
              imgs={playingCards1Imgs}
            />
            <PlayingCard
              href="https://dama-pik.com.ua/cards/french-suit/classic-470/"
              title="Karty do gry №490"
              x={2213}
              y={0}
              width={685}
              height={1050}
              imgs={playingCards1Imgs}
            />
            <PlayingCard title="Greek cats" x={2912} y={0} width={715} height={1045} imgs={playingCards1Imgs} />
            <PlayingCard
              href="http://a.trionfi.eu/WWPCM/decks04/d03890/d03890.htm"
              title="Sweet heart - Nude playing cards"
              x={3648}
              y={0}
              width={725}
              height={1040}
              imgs={playingCards1Imgs}
            />
            <PlayingCard title="Lattjo" x={4397} y={0} width={665} height={1045} imgs={playingCards1Imgs} />
            <PlayingCard
              href="https://www.wopc.co.uk/russia/white-palekh"
              title="Белый палех"
              x={5082}
              y={0}
              width={660}
              height={1065}
              imgs={playingCards1Imgs}
            />
            <PlayingCard
              href="https://www.wopc.co.uk/russia/madam-luck"
              title="Госпожа удача"
              x={5767}
              y={0}
              width={692}
              height={1065}
              imgs={playingCards1Imgs}
            />
            <PlayingCard
              href="https://www.wopc.co.uk/russia/neva"
              title="Невские"
              x={6488}
              y={0}
              width={670}
              height={1075}
              imgs={playingCards1Imgs}
            />
            <PlayingCard title="Атласные" x={7166} y={0} width={680} height={1075} imgs={playingCards1Imgs} />
            <PlayingCard
              href="https://www.wopc.co.uk/russia/komandirskie-commanders"
              title="Командирские"
              x={7858}
              y={0}
              width={699}
              height={1070}
              imgs={playingCards1Imgs}
            />

            <PlayingCard
              href="https://russcards.com/seriya-igralnyh-kart-derzhava"
              title="Derzhava"
              x={0}
              y={1031}
              width={750}
              height={1030}
              imgs={playingCards1Imgs}
            />
            <PlayingCard
              title="One Hundred Dollars"
              href="https://dama-pik.com.ua/cards/standard/one-hundred-dollars/"
              x={757}
              y={1045}
              width={665}
              height={1023}
              imgs={playingCards1Imgs}
            />
            <PlayingCard
              href="https://www.wopc.co.uk/israel/jacobs-bible-cards"
              title="Jacob's Bible Cards"
              x={1432}
              y={1048}
              width={749}
              height={1012}
              imgs={playingCards1Imgs}
            />
            <PlayingCard title="100 гадоў БНР" x={2184} y={1059} width={750} height={1035} imgs={playingCards1Imgs} />
            <PlayingCard
              href="https://dama-pik.com.ua/cards/otherm/abraxas/"
              title="Abraxas"
              x={2941}
              y={1045}
              width={684}
              height={1045}
              imgs={playingCards1Imgs}
            />
            <PlayingCard title="Hidden Part" x={3633} y={1059} width={635} height={1009} imgs={playingCards1Imgs} />
            <PlayingCard
              href="https://www.wopc.co.uk/usa/inky-dinky/kitten-club"
              title="Kitten Club Playing Cards"
              x={4275}
              y={1059}
              width={745}
              height={1032}
              imgs={playingCards1Imgs}
            />
            <PlayingCard
              href="https://dama-pik.com.ua/cards/international-style/royal-dollar/"
              title="Playing cards"
              x={5025}
              y={1074}
              width={670}
              height={1015}
              imgs={playingCards1Imgs}
            />
            <PlayingCard
              href="https://www.wopc.co.uk/usa/inky-dinky/mermaid-queen"
              title="Mermaid Queen Playing Cards"
              x={5702}
              y={1067}
              width={735}
              height={1020}
              imgs={playingCards1Imgs}
            />
            <PlayingCard
              href="https://www.wopc.co.uk/russia/karty-derzhavnye"
              title="Державные"
              x={6474}
              y={1074}
              width={680}
              height={1060}
              imgs={playingCards1Imgs}
            />
            <PlayingCard
              href="https://dama-pik.com.ua/cards/french-suit/vremena-goda+1/"
              title="Времена года"
              x={7159}
              y={1081}
              width={685}
              height={1060}
              imgs={playingCards1Imgs}
            />
            <PlayingCard
              href="https://dama-pik.com.ua/cards/french-suit/karty-do-gry-/"
              title="Skat"
              x={7865}
              y={1074}
              width={677}
              height={1035}
              imgs={playingCards1Imgs}
            />

            <PlayingCard
              href="https://dama-pik.com.ua/cards/classic/salon-karte-66/"
              title="Salon-Karte №66"
              x={7}
              y={2069}
              width={680}
              height={1038}
              imgs={playingCards1Imgs}
            />
            <PlayingCard
              href="https://dama-pik.com.ua/cards/computer-games/pixel-art/"
              title="Pixel Art"
              x={699}
              y={2069}
              width={750}
              height={1052}
              imgs={playingCards1Imgs}
            />
            <PlayingCard title="Царик Филипп №3" x={1456} y={2068} width={715} height={1062} imgs={playingCards1Imgs} />
            <PlayingCard
              href="http://www.a.trionfi.eu/WWPCM/decks04/d03409/d03409.htm"
              title="Ennia"
              x={2198}
              y={2105}
              width={670}
              height={1031}
              imgs={playingCards1Imgs}
            />
            <PlayingCard title="Portugal" x={2875} y={2098} width={710} height={1025} imgs={playingCards1Imgs} />
            <PlayingCard
              href="https://www.wopc.co.uk/germany/rosina-wachtmeister-playing-cards"
              title="Rosina Watchmeister"
              x={3605}
              y={2083}
              width={667}
              height={1035}
              imgs={playingCards1Imgs}
            />
            <PlayingCard
              href="https://dama-pik.com.ua/cards/policy/ptn-pnkh-vesela-politika/"
              title="Весела політика"
              x={4285}
              y={2098}
              width={755}
              height={1052}
              imgs={playingCards1Imgs}
            />
            <PlayingCard
              href="https://dama-pik.com.ua/cards/mythology-and-fantasy/greek-mythology+2/"
              title="Greek mythology"
              x={5050}
              y={2095}
              width={730}
              height={1047}
              imgs={playingCards1Imgs}
            />
            <PlayingCard
              href="https://dama-pik.com.ua/cards/russian-motifs/atlasnye2/"
              title="Атласные"
              x={5782}
              y={2105}
              width={687}
              height={1074}
              imgs={playingCards1Imgs}
            />
            <PlayingCard
              href="http://www.a.trionfi.eu/WWPCM/WWPCM/Turkey0.htm"
              title="Turkey"
              x={6481}
              y={2148}
              width={674}
              height={1038}
              imgs={playingCards1Imgs}
            />
            <PlayingCard
              href="https://www.wopc.co.uk/belarus/lapin-brothers"
              title="Карты Лапиных"
              x={7159}
              y={2148}
              width={670}
              height={1030}
              imgs={playingCards1Imgs}
            />
            <PlayingCard
              href="https://www.wopc.co.uk/russia/historical"
              title="Исторические"
              x={7851}
              y={2119}
              width={690}
              height={1070}
              imgs={playingCards1Imgs}
            />

            {/* Row #4 */}
            <PlayingCard
              href="http://www.a.trionfi.eu/WWPCM/decks/d00150/d00150.htm"
              title="Петергоф"
              x={0}
              y={0}
              width={677}
              height={1070}
              imgs={playingCards4Imgs}
            />
            <PlayingCard
              href="https://unitedcardists.com/viewtopic.php?f=8&t=5424"
              title="Pixel Cards"
              x={695}
              y={0}
              width={750}
              height={1052}
              imgs={playingCards4Imgs}
            />
            <PlayingCard
              href="https://dama-pik.com.ua/cards/russian-motifs/moskovskiy-suvenir-reprint/"
              title="Московский сувенир (репринт)"
              x={1445}
              y={0}
              width={645}
              height={1023}
              imgs={playingCards4Imgs}
            />
            <PlayingCard
              href="http://a.trionfi.eu/WWPCM/decks07/d05833/d05833.htm"
              title="Spider-Man"
              x={2095}
              y={0}
              width={655}
              height={1040}
              imgs={playingCards4Imgs}
            />
            <PlayingCard
              href="https://dama-pik.com.ua/cards/french-suit/vsya-vlast/"
              title="Вся власть"
              x={2760}
              y={0}
              width={685}
              height={1059}
              imgs={playingCards4Imgs}
            />
            <PlayingCard
              href="https://dama-pik.com.ua/cards/personality/partiya-/"
              title="Партия"
              x={3453}
              y={0}
              width={663}
              height={1038}
              imgs={playingCards4Imgs}
            />
            <PlayingCard
              href="https://dama-pik.com.ua/cards/otherm/knyazheskie/"
              title="Княжеские"
              x={4120}
              y={0}
              width={692}
              height={1075}
              imgs={playingCards4Imgs}
            />
            <PlayingCard
              href="https://www.artlebedev.ru/space-invaders/"
              title="Космические захватчики"
              x={4816}
              y={0}
              width={670}
              height={1059}
              imgs={playingCards4Imgs}
            />
            <PlayingCard
              href="https://www.kickstarter.com/projects/1495552219/ephemerid-playing-cards"
              title="Ephemerid"
              x={5486}
              y={0}
              width={757}
              height={1059}
              imgs={playingCards4Imgs}
            />
            <PlayingCard
              title="Karty do PLAYowania"
              x={6243}
              y={0}
              width={684}
              height={1052}
              imgs={playingCards4Imgs}
            />
            <PlayingCard
              title="Glow-in-the-dark playing cards"
              x={6928}
              y={0}
              width={742}
              height={1045}
              imgs={playingCards4Imgs}
            />
            <PlayingCard
              href="https://dama-pik.com.ua/cards/french-suit/palekh/"
              title="Палех"
              x={7671}
              y={0}
              width={699}
              height={1072}
              imgs={playingCards4Imgs}
            />

            {/* row #5 */}
            <PlayingCard title="Xuebao No. 2000" x={0} y={0} width={670} height={1038} imgs={playingCards5Imgs} />
            <PlayingCard title="Wanshengda 9706" x={672} y={0} width={677} height={1038} imgs={playingCards5Imgs} />
            <PlayingCard
              title="Времена года (китайский репринт)"
              x={1355}
              y={0}
              width={670}
              height={1031}
              imgs={playingCards5Imgs}
            />
            <PlayingCard
              title="Mad night powered by Tabasco sauce"
              x={2025}
              y={0}
              width={685}
              height={1052}
              imgs={playingCards5Imgs}
            />
            <PlayingCard
              href="https://www.wopc.co.uk/russia/literature-and-theatre"
              title="Новый стиль"
              x={2710}
              y={0}
              width={685}
              height={1059}
              imgs={playingCards5Imgs}
            />
            <PlayingCard title="Playing cards" x={3403} y={0} width={749} height={1035} imgs={playingCards5Imgs} />
            <PlayingCard
              href="https://www.wopc.co.uk/russia/slavonic"
              title="Славянские"
              x={4157}
              y={0}
              width={685}
              height={1070}
              imgs={playingCards5Imgs}
            />
            <PlayingCard
              href="https://www.wopc.co.uk/russia/diana"
              title="Диана"
              x={4844}
              y={0}
              width={684}
              height={1070}
              imgs={playingCards5Imgs}
            />
            <PlayingCard
              href="https://www.wopc.co.uk/russia/slav-costumes"
              title="Русский стиль"
              x={5538}
              y={0}
              width={684}
              height={1067}
              imgs={playingCards5Imgs}
            />
            <PlayingCard title="Budapest" x={6222} y={0} width={667} height={1031} imgs={playingCards5Imgs} />
            <PlayingCard
              title="Карти за игра: 55 чудесни изгледа от България"
              x={6892}
              y={0}
              width={684}
              height={1059}
              imgs={playingCards5Imgs}
            />
            <PlayingCard
              href="https://dama-pik.com.ua/cards/international-style/international/"
              title="International"
              x={7585}
              y={0}
              width={680}
              height={1065}
              imgs={playingCards5Imgs}
            />

            {/* row #6 */}
            <PlayingCard
              href="https://www.artlebedev.ru/mafia/"
              title="Mafia"
              x={0}
              y={0}
              width={677}
              height={1074}
              imgs={playingCards6Imgs}
            />
            <PlayingCard
              href="https://www.wopc.co.uk/russia/maya"
              title="Майа"
              x={677}
              y={0}
              width={692}
              height={1081}
              imgs={playingCards6Imgs}
            />
            <PlayingCard
              href="https://www.wopc.co.uk/poland/rhineland-pattern-by-kzwp"
              title="Рейнские"
              x={1369}
              y={0}
              width={764}
              height={1115}
              imgs={playingCards6Imgs}
            />
            <PlayingCard
              title="Dubai"
              href="https://dama-pik.com.ua/cards/othercity/dubai+II/"
              x={2138}
              y={0}
              width={680}
              height={1052}
              imgs={playingCards6Imgs}
            />
            <PlayingCard
              title="Kartу do gry Medicine"
              x={2819}
              y={0}
              width={692}
              height={1081}
              imgs={playingCards6Imgs}
            />
            <PlayingCard
              title="Karty do Gry No.410"
              href="https://www.wopc.co.uk/poland/gaber"
              x={3511}
              y={0}
              width={692}
              height={1045}
              imgs={playingCards6Imgs}
            />
            <PlayingCard title="Playing cards 777" x={4203} y={0} width={692} height={1052} imgs={playingCards6Imgs} />
            <PlayingCard
              href="https://www.behance.net/gallery/13748037/Brosmind-Playing-Cards-for-Bicycle"
              title="Bicycle: Brosmind"
              x={4895}
              y={0}
              width={749}
              height={1067}
              imgs={playingCards6Imgs}
            />
            <PlayingCard
              href="https://www.wopc.co.uk/poland/jagiellons"
              title="Jagiellońskie"
              x={5645}
              y={0}
              width={690}
              height={1045}
              imgs={playingCards6Imgs}
            />
            <PlayingCard
              href="https://www.wopc.co.uk/russia/east-slavonic-mythology"
              title="Низшие духи восточнославянской мифологии"
              x={6337}
              y={0}
              width={670}
              height={1081}
              imgs={playingCards6Imgs}
            />
            <PlayingCard
              href="https://dama-pik.com.ua/cards/advertising/science-fiction-1659/"
              title="Sience-Fiction"
              x={7010}
              y={0}
              width={757}
              height={1059}
              imgs={playingCards6Imgs}
            />
            <PlayingCard
              href="https://dama-pik.com.ua/cards/classic/black-russian-1670/"
              title="Black Russian"
              x={7764}
              y={0}
              width={757}
              height={1067}
              imgs={playingCards6Imgs}
            />

            {/* row #7 */}
            <PlayingCard title="Thingvellir" x={0} y={0} width={677} height={1059} imgs={playingCards7Imgs} />
            <PlayingCard
              title="Kartу do gry Medicine"
              x={677}
              y={0}
              width={685}
              height={1067}
              imgs={playingCards7Imgs}
            />
            <PlayingCard
              href="https://dama-pik.com.ua/cards/french-suit/luxury/"
              title="Luxury"
              x={1362}
              y={0}
              width={728}
              height={1095}
              imgs={playingCards7Imgs}
            />
            <PlayingCard
              href="http://a.trionfi.eu/WWPCM/decks07/d05459/d05459.htm"
              title="Muzeum Powstania Warszawskiego"
              x={2098}
              y={0}
              width={670}
              height={1059}
              imgs={playingCards7Imgs}
            />
            <PlayingCard
              href="https://designreviewed.com/artefacts/el-al-israel-airlines-playing-cards-1960s-designed-by-jean-david/"
              title="EL AL Air Lines"
              x={2768}
              y={0}
              width={692}
              height={1074}
              imgs={playingCards7Imgs}
            />
            <PlayingCard
              href="https://www.wopc.co.uk/hungary/artex/romi-kartya"
              title="Romikartya 3"
              x={3467}
              y={0}
              width={670}
              height={1059}
              imgs={playingCards7Imgs}
            />
            <PlayingCard
              href="https://dama-pik.com.ua/cards/poland/zamki-w-polsce/"
              title="Zamki w Polsce"
              x={4145}
              y={0}
              width={651}
              height={1023}
              imgs={playingCards7Imgs}
            />
            <PlayingCard
              href="https://dama-pik.com.ua/cards/ethnography/polska-sztuka-ludowa/"
              title="Polska Sztuka Ludowa"
              x={4801}
              y={0}
              width={665}
              height={1052}
              imgs={playingCards7Imgs}
            />
            <PlayingCard
              href="https://mlodygiercownik.pl/2017/06/14/recenzja-talii-kart-klasycznych-grzyby-polski/"
              title="Grzyby Polski"
              x={5472}
              y={0}
              width={680}
              height={1059}
              imgs={playingCards7Imgs}
            />
            <PlayingCard
              href="https://dama-pik.com.ua/cards/mythology-and-fantasy/marry-christmas/"
              title="Merry Christmas Playing Cards"
              x={6157}
              y={0}
              width={692}
              height={1059}
              imgs={playingCards7Imgs}
            />
            <PlayingCard
              href="https://dama-pik.com.ua/cards/football/warka/"
              title="Warka"
              x={6849}
              y={0}
              width={692}
              height={1067}
              imgs={playingCards7Imgs}
            />
            <PlayingCard
              href="https://dama-pik.com.ua/cards/french-suit/rois-de-france/"
              title="Rois de France"
              x={7539}
              y={0}
              width={744}
              height={1049}
              imgs={playingCards7Imgs}
            />

            {/* row #8 */}
            <PlayingCard title="Roma" x={0} y={0} width={670} height={1050} imgs={playingCards8Imgs} />
            <PlayingCard
              href="https://dama-pik.com.ua/cards/music/pink-floyd-i/"
              title="Pink Floyd"
              x={670}
              y={5}
              width={742}
              height={1059}
              imgs={playingCards8Imgs}
            />
            <PlayingCard
              href="https://www.wopc.co.uk/poland/kzwp-kr%C3%B3lewskie"
              title="Królewskie"
              x={1420}
              y={0}
              width={675}
              height={1059}
              imgs={playingCards8Imgs}
            />
            <PlayingCard
              href="https://www.kickstarter.com/projects/sunishchabba/bosch-playing-cards-0"
              title="Bosch"
              x={2098}
              y={0}
              width={750}
              height={1046}
              imgs={playingCards8Imgs}
            />
            <PlayingCard
              href="https://www.kickstarter.com/projects/sunishchabba/a-motley-pack-transformation-playing-cards"
              title="A Motley Pack"
              x={2850}
              y={0}
              width={750}
              height={1059}
              imgs={playingCards8Imgs}
            />
            <PlayingCard
              href="https://www.kickstarter.com/projects/fallisdesign/broken-crowns-playing-cards"
              title="Broken crowns"
              x={3602}
              y={0}
              width={749}
              height={1049}
              imgs={playingCards8Imgs}
            />
            <PlayingCard
              href="https://kubikgames.by/ru/igralnyya-karty-vkl/"
              title="ВКЛ. Часть 1"
              x={4358}
              y={0}
              width={672}
              height={1036}
              imgs={playingCards8Imgs}
            />
            <PlayingCard
              href="https://www.wopc.co.uk/germany/ass/cherie-7022"
              title="Chérie"
              x={5046}
              y={0}
              width={665}
              height={1059}
              imgs={playingCards8Imgs}
            />
            <PlayingCard
              href="https://www.wopc.co.uk/germany/altenburger-spielkartenfabrik/angler-skat"
              title="Angler Skat"
              x={5714}
              y={5}
              width={682}
              height={1034}
              imgs={playingCards8Imgs}
            />
            <PlayingCard
              href="https://www.wopc.co.uk/denmark/flying-tiger"
              title="Playing cards"
              x={6401}
              y={0}
              width={673}
              height={1044}
              imgs={playingCards8Imgs}
            />
            <PlayingCard title="ВКЛ. Часть 2" x={7080} y={5} width={676} height={1037} imgs={playingCards8Imgs} />
            <PlayingCard
              href="https://www.sklep.mleczko.pl/pl/p/Karty-Gra-w-Pana/1612"
              title="Gra w Pana"
              x={7760}
              y={0}
              width={745}
              height={1048}
              imgs={playingCards8Imgs}
            />

            {/* row #9 */}
            <PlayingCard title="Medicine" x={2} y={15} width={691} height={1044} imgs={playingCards9Imgs} />
            <PlayingCard title="Kamasutra Comic II" x={693} y={0} width={736} height={1034} imgs={playingCards9Imgs} />
            <PlayingCard
              href="https://dama-pik.com.ua/cards/international-style/picasso-2235/"
              title="Picasso"
              x={1431}
              y={0}
              width={692}
              height={1061}
              imgs={playingCards9Imgs}
            />
            <PlayingCard
              href="https://cardbureau.ru/shop/hi-fi-ciao-2023"
              title="Hi-Fi"
              x={2125}
              y={0}
              width={748}
              height={1043}
              imgs={playingCards9Imgs}
            />
            <PlayingCard
              href="https://cardbureau.ru/shop/popkart01"
              title="Попкарт"
              x={2874}
              y={0}
              width={753}
              height={1054}
              imgs={playingCards9Imgs}
            />
            <PlayingCard
              title="Karty do gry z grafikami z kolekcji Zodiak"
              x={3632}
              y={0}
              width={687}
              height={1051}
              imgs={playingCards9Imgs}
            />
            <PlayingCard
              href="https://alex-makk.livejournal.com/25552.html"
              title="Русские игральные карты в стиле супрематизма"
              x={4332}
              y={0}
              width={687}
              height={1063}
              imgs={playingCards9Imgs}
            />
            <PlayingCard title="Darłówko i okolice" x={5025} y={0} width={699} height={1070} imgs={playingCards9Imgs} />
            <PlayingCard title="Nice" x={5724} y={0} width={688} height={1042} imgs={playingCards9Imgs} />
            <PlayingCard
              href="https://www.wopc.co.uk/poland/kasztelanskie"
              title="Mexico 86 (Kasztelanskie)"
              x={6414}
              y={0}
              width={691}
              height={1042}
              imgs={playingCards9Imgs}
            />
            <PlayingCard
              href="https://www.piatnik.pl/1300"
              title="Piatnic Classic No. 1300"
              x={7109}
              y={0}
              width={692}
              height={1063}
              imgs={playingCards9Imgs}
            />
            <PlayingCard
              href="https://neroshop.ru/product/meowy-scythes/"
              title="Meowy Scythes"
              x={7801}
              y={0}
              width={757}
              height={1049}
              imgs={playingCards9Imgs}
            />

            {/* row #10 */}
            <PlayingCard title="Tsaryk Family" x={0} y={0} width={707} height={1006} imgs={playingCards10Imgs} />
            <PlayingCard
              title="Casino İskambil Kart Destesi"
              href="https://www.flyingtiger.com.tr/en/products/casino-i%CC%87skambil-kart-destesi"
              x={707}
              y={0}
              width={689}
              height={1056}
              imgs={playingCards10Imgs}
            />
            <PlayingCard
              title="Karty Wyborcze"
              href="http://a.trionfi.eu/WWPCM/decks04/d03736/d03736.htm"
              x={1395}
              y={0}
              width={692}
              height={1056}
              imgs={playingCards10Imgs}
            />
            <PlayingCard
              title="Kamasutra"
              href="https://www.budgetland.nl/de/produkte/479918-speelkaarten-kamasutra-54-kaarten#beschreibung"
              x={2084}
              y={0}
              width={674}
              height={1042}
              imgs={playingCards10Imgs}
            />
            <PlayingCard
              title="Ritz. Karty 2 talie"
              href="https://www.piatnik.pl/1197?pid=64"
              x={2758}
              y={0}
              width={692}
              height={1067}
              imgs={playingCards10Imgs}
            />
            <PlayingCard
              title="The Birth of Motorization 1885-1985"
              href="https://www.wopc.co.uk/poland/auto"
              x={3450}
              y={0}
              width={696}
              height={1053}
              imgs={playingCards10Imgs}
            />
            <PlayingCard
              title="Żubrówka"
              href="https://blog.goldensubmarine.com/puszcza-pelna-wyjatkowych-gatunkow/"
              x={4146}
              y={0}
              width={680}
              height={1050}
              imgs={playingCards10Imgs}
            />
            <PlayingCard
              title="Servicebolaget Pedanten"
              href="https://www.wopc.co.uk/sweden/standard-swedish-pattern"
              x={4813}
              y={0}
              width={692}
              height={1060}
              imgs={playingCards10Imgs}
            />
            <PlayingCard
              title="Caixa Geral de Depositos"
              href="https://www.wopc.co.uk/france/genoese-pattern"
              x={5501}
              y={0}
              width={692}
              height={1053}
              imgs={playingCards10Imgs}
            />
            <PlayingCard title="Birds" x={6193} y={0} width={692} height={1056} imgs={playingCards10Imgs} />
            <PlayingCard
              title="Croatia"
              href="http://a.trionfi.eu/WWPCM/decks20/d18067/d18067.htm"
              x={6885}
              y={0}
              width={671}
              height={1042}
              imgs={playingCards10Imgs}
            />
            <PlayingCard title="Croatia" x={7556} y={0} width={681} height={1045} imgs={playingCards10Imgs} />

            {/* row #11 */}
            <PlayingCard
              title="Paris pattern"
              href="https://www.wopc.co.uk/france/paris-pattern"
              x={0}
              y={2}
              width={662}
              height={1001}
              imgs={playingCards11Imgs}
            />
            <PlayingCard
              title="Rommé 64"
              href="https://www.wopc.co.uk/germany/ass/north-german-pattern"
              x={657}
              y={0}
              width={684}
              height={1045}
              imgs={playingCards11Imgs}
            />
            <PlayingCard title="Ancient Egypt" x={1341} y={0} width={750} height={1044} imgs={playingCards11Imgs} />
            <PlayingCard title="Plastic cards" x={2091} y={0} width={674} height={1036} imgs={playingCards11Imgs} />
            <PlayingCard
              title="Moomin playing cards"
              href="https://moomin.pl/products/standardowa-talia-kart-do-gry-moomin-25-puckator"
              x={2767}
              y={0}
              width={754}
              height={1050}
              imgs={playingCards11Imgs}
            />
            <PlayingCard
              title="Bicycle: Back to the Future"
              href="https://benl.bicyclecards.com/product/bicycle-back-to-the-future/"
              x={3517}
              y={0}
              width={747}
              height={1046}
              imgs={playingCards11Imgs}
            />

            {/* unusual */}
            <PlayingCard
              href="https://dama-pik.com.ua/cards/humor/gra-wstepna/"
              title="Gra wstępna"
              x={1485}
              y={1254}
              width={800}
              height={1160}
              imgs={playingCardsXImgs}
            />
            <PlayingCard title="Playing cards" x={1499} y={0} width={1081} height={1232} imgs={playingCardsXImgs} />
            <PlayingCard title="Царик Филипп №1" x={2588} y={7} width={857} height={1218} imgs={playingCardsXImgs} />
            <PlayingCard
              href="https://www.wopc.co.uk/germany/ass/bavarian-single-ended"
              title="Schafkopf Tarock"
              x={2292}
              y={1232}
              width={663}
              height={1190}
              imgs={playingCardsXImgs}
            />
            <PlayingCard
              href="https://www.horizonsmusic.co.uk/products/pink-floyd-pink-floyd-cassette-playing-cards"
              title="Pink Floyd Playing Cards"
              x={1972}
              y={2427}
              width={751}
              height={1180}
              imgs={playingCardsXImgs}
            />
            <PlayingCard
              href="https://www.kisskissbankbank.com/en/projects/la-sainte-sature"
              title="Le jeu de la Sainte Sature"
              x={1196}
              y={2412}
              width={773}
              height={1243}
              imgs={playingCardsXImgs}
            />
            <PlayingCard
              href="http://a.trionfi.eu/WWPCM/decks/d00113/d00113.htm"
              title="Tarot De Luxe"
              x={0}
              y={2249}
              width={725}
              height={1319}
              imgs={playingCardsXImgs}
            />
            <PlayingCard
              title="Китайские из Temu"
              x={730}
              y={2251}
              width={465}
              height={1420}
              imgs={playingCardsXImgs}
            />
            <PlayingCard
              href="http://nacekomie.ru/hachette/enciklopediya-taro-ashet-kollekciya.html"
              title="Универсальное таро"
              x={3451}
              y={6}
              width={785}
              height={1422}
              imgs={playingCardsXImgs}
            />
            <PlayingCard title="Playing cards" x={0} y={0} width={1485} height={2242} imgs={playingCardsXImgs} />
          </Container>
          <figcaption>{(item.data as Data).imgTitle}</figcaption>
        </Figure>
      </Content>
      <Footer>
        <ActionButton onClick={onClose}>{i18nStore.labels.close}</ActionButton>
      </Footer>
    </Padding>
  )
}

export default PlayingCardsPage
