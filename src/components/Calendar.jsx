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
                        <Event event='Fancy Dinner 🍽️' color="green"/>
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
                        <Event event='Morning Run 🏃' color="green"/>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                    </tr>
                    <tr>
                        <td className="time">9 AM</td>
                        <td></td>
                        <Event event='Lecture 📚' color="blue"/>
                        <td></td>
                        <Event event='Lecture 📚' color="blue"/>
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
                        <Event event='Brunch with Tim' color="blue"/>
                    </tr>
                    <tr>
                        <td className="time">12 PM</td>
                        <td></td>
                        <Event event='Work 👷' color="red"/>
                        <td></td>
                        <Event event='Work 👷' color="red"/>
                        <td></td>
                        <td></td>
                        <td></td>
                    </tr>
                    <tr>
                        <td className="time">2 PM</td>
                        <td></td>
                        <td></td>
                        <Event event='Dentist 🦷' color="red"/>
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
                        <Event event='Gym 💪' color="purple"/>
                        <td></td>
                        <td></td>
                        <td></td>
                    </tr>
                    <tr>
                        <td className="time">5:30 PM</td>
                        <Event event='Game Night 🎮' color="yellow"/>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <Event event='Live Music 🎵' color="blue"/>
                    </tr>
                </tbody>
            </table>
        </div>

    );
}

export default Calendar;