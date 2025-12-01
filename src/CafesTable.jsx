    // {
    //   id: 1,
    //   name: 'У нас есть кофе',
    //   desc: 'Вкусный кофе всегда',
    //   subwayCode: 'Alexanders Garden',
    //   address: 'ул. Моховая, 11',
    //   workTime: '8:00 - 20:00',
    //   img: 'https://s.restorating.ru/w/1920x1080/articles/2886/None-109637.jpeg',
    // },

import { useState, useEffect } from 'react'
import axios from 'axios'
import FilterCafes from './FilterCafes'

const def_img = 'https://via.placeholder.com/150'
export default () => {
    const [cards, set_cards] = useState([])
    const [filter, set_filter] = useState('All')

    useEffect(() => {
        (async () => {
            try {
                set_cards((await axios.get('/cafes')).data.cafes)
            } catch(err) {
                console.error(err)
            }
        })()
    }, [])

    const handle_filter = (e) => {
        set_filter(e.target.value)
    }
    
    return (
        <div id="container" class="container m-3">
            <div class="cafesTable">
                <FilterCafes handle_filter={handle_filter} ></FilterCafes>
                <ul className="cardsList">
                    {cards.map(({ id, name, desc, subwayCode, address, workTime, img }) => {
                        if (filter !== 'All' && filter !== subwayCode) {
                            return
                        }
                        return (<li className="card" key={id}>
                            <img src={img || def_img} alt="" />
                            <h2>{name}</h2>
                            <p>{desc}</p>
                            <p>{address}</p>
                            <p>Subway: {subwayCode}</p>
                            <p>{workTime}</p>
                        </li>)
                    })}
                </ul>
            </div>
        </div>
    )
}
