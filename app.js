const { createApp } = Vue;

createApp({
    components: {
        'birthday-card': {
            template: `
                <div>
                    <div v-if="!showCard" class="button-container">
                        <div class="gift-icon">🎁</div>
                        <h2 class="invitation-text">Tienes un mensaje especial</h2>
                        <button @click="openCard" class="open-button">
                            Abrir Carta
                        </button>
                    </div>

                    <div v-if="showCard" class="birthday-container">
                        <div class="decorative-elements">
                            <span class="balloon">🎈</span>
                            <span class="balloon">🎉</span>
                            <span class="balloon">🎁</span>
                        </div>
                        
                        <div class="header">
                            <h1 class="title">{{ title }}</h1>
                            <h2 class="recipient-name">{{ recipientName }}</h2>
                        </div>
                        
                        <div class="message-content">
                            <p v-for="(paragraph, index) in messageParagraphs" :key="index">
                                {{ paragraph }}
                            </p>
                        </div>
                        
                        <div class="signature">
                            <p>{{ signatureText }}</p>
                            <p><strong>{{ senderName }}</strong></p>
                        </div>
                    </div>
                </div>
            `,
            data() {
                return {
                    showCard: false,
                    title: '¡Feliz Cumpleaños!',
                    recipientName: 'Luis Arbeto Parada',
                    messageParagraphs: [
                        'Hoy, en este día tan especial, quiero desearle un cumpleaños lleno de alegría, salud y bendiciones. Que Dios le regale muchos años más de vida, sabiduría y cosas buenas.',
                        'Aprovecho también para agradecerle de corazón por todo lo que ha hecho por mí y por mi familia. Gracias por darme la oportunidad de estudiar, por apoyarme cuando más lo necesité, y por estar pendiente de mi mamá y mi hermana. Ese tipo de gestos no los hace cualquiera, y por eso para mí usted es una persona de un corazón enorme.',
                        'Todo lo que estoy logrando hoy lleva un pedacito de su apoyo, y siempre voy a recordar su ayuda con gratitud y respeto.',
                        'Espero que en su día reciba todo el cariño que se merece. Que la pase muy bien, rodeado de las personas que lo aprecian y valoran.',
                        'Feliz cumpleaños, y que vengan muchos más.'
                    ],
                    signatureText: 'Con agradecimiento,',
                    senderName: 'Jorge Andrés Bocanegra Contreras'
                }
            },
            methods: {
                openCard() {
                    this.showCard = true;
                    // Reproducir música de Las Mañanitas
                    const audio = new Audio('LAS MAÑANITAS - Vicente Fernández (LETRA) [5ar42kauTd8].mp3');
                    audio.volume = 0.5;
                    audio.play().catch(err => console.log('Error al reproducir audio:', err));
                }
            }
        }
    }
}).mount('#app');
