import Event from './Event.jsx'

const Calendar = () => {
    return (
        <div className="Calendar">
            <table>
                <thead>
                    <tr>
                        <th></th>
                        <th>Sunday</th>
                        <th>Monday</th>
                        <th>Tuesday</th>
                        <th>Wednesday</th>
                        <th>Thursday</th>
                        <th>Friday</th>
                        <th>Saturday</th>
                    </tr>
                </thead>
                <tbody>
                   <tr>
                        <td className="time">6:30 AM</td>
                        <Event event='Fancy Dinner 🍽️' color="green" location="Chili's 🌶️"/>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                    </tr>
                    <tr>
                        <td className="time">8 AM</td>
                        <td></td>
                        <Event event='Morning Run 🏃' color="green" location="Balboa Park"/>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                    </tr>
                    <tr>
                        <td className="time">9 AM</td>
                        <td></td>
                        <Event event='Lecture 📚' color="blue" location="PSLH" />
                        <td></td>
                        <Event event='Lecture 📚' color="blue" location="PSLH"/>
                        <td></td>
                        <td></td>
                        <td></td>
                    </tr>
                    <tr>
                        <td className="time">10:30 AM</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <Event event='Brunch with Tim' color="blue" location="The Broken Yolk"/>
                    </tr>
                    <tr>
                        <td className="time">12 PM</td>
                        <td></td>
                        <Event event='Work 👷' color="red" location="Office"/>
                        <td></td>
                        <Event event='Work 👷' color="red" location="Office"/>
                        <td></td>
                        <td></td>
                        <td></td>
                    </tr>
                    <tr>
                        <td className="time">2 PM</td>
                        <td></td>
                        <td></td>
                        <Event event='Dentist 🦷' color="red" location="Smile Dental"/>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                    </tr>
                    <tr>
                        <td className="time">4 PM</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <Event event='Gym 💪' color="purple" location="EOS Fitness"/>
                        <td></td>
                        <td></td>
                        <td></td>
                    </tr>
                    <tr>
                        <td className="time">5:30 PM</td>
                        <Event event='Game Night 🎮' color="yellow" location="Alex's Place"/>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <Event event='Live Music 🎵' color="blue" location="The Casbah"/>
                    </tr>
                </tbody>
            </table>
        </div>

    );
}

export default Calendar;