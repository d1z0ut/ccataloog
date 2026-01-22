'use client'

import { Header } from '@/components/Header'
import { BottomNavigation } from '@/components/BottomNavigation'
import { useTelegram } from '@/components/TelegramProvider'

export default function ShippingPage() {
  const { webApp } = useTelegram()
  const isDark = webApp?.colorScheme === 'dark'

  return (
    <div
      className={`min-h-screen ${
        isDark ? 'bg-[var(--tg-theme-bg-color)]' : 'bg-gray-50'
      }`}
    >
      <Header />

      <main className="container mx-auto px-4 pb-24">
        <div className="py-6">
          <h1
            className={`text-2xl font-bold mb-6 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}
          >
            Доставка и оплата
          </h1>

          <div className="space-y-6">
            <section>
              <h2
                className={`text-xl font-semibold mb-3 ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}
              >
                Способы доставки
              </h2>
              <div
                className={`space-y-3 ${
                  isDark ? 'text-gray-300' : 'text-gray-700'
                }`}
              >
                <div>
                  <p className="font-medium mb-1">Курьерская доставка</p>
                  <p className="text-sm">
                    Доставка по городу в течение 1-2 рабочих дней. Стоимость:
                    300₽. При заказе от 5000₽ — бесплатно.
                  </p>
                </div>
                <div>
                  <p className="font-medium mb-1">Почта России</p>
                  <p className="text-sm">
                    Доставка по всей России. Срок доставки: 5-14 рабочих дней.
                    Стоимость рассчитывается при оформлении заказа.
                  </p>
                </div>
                <div>
                  <p className="font-medium mb-1">Пункты выдачи</p>
                  <p className="text-sm">
                    Самовывоз из пунктов выдачи в вашем городе. Срок готовности:
                    1-2 рабочих дня. Стоимость: 200₽.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2
                className={`text-xl font-semibold mb-3 ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}
              >
                Способы оплаты
              </h2>
              <div
                className={`space-y-3 ${
                  isDark ? 'text-gray-300' : 'text-gray-700'
                }`}
              >
                <div>
                  <p className="font-medium mb-1">Банковская карта</p>
                  <p className="text-sm">
                    Оплата картой Visa, MasterCard, МИР онлайн при оформлении
                    заказа.
                  </p>
                </div>
                <div>
                  <p className="font-medium mb-1">Наличными</p>
                  <p className="text-sm">
                    Оплата наличными курьеру при получении заказа.
                  </p>
                </div>
                <div>
                  <p className="font-medium mb-1">Электронные кошельки</p>
                  <p className="text-sm">
                    Оплата через Яндекс.Кассу, Сбербанк Онлайн и другие системы.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2
                className={`text-xl font-semibold mb-3 ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}
              >
                Возврат и обмен
              </h2>
              <p
                className={`text-sm leading-relaxed ${
                  isDark ? 'text-gray-300' : 'text-gray-700'
                }`}
              >
                Вы можете вернуть или обменять товар в течение 14 дней с момента
                покупки при условии сохранения товарного вида, бирок и упаковки.
                Возврат осуществляется через курьера или в пункте выдачи.
              </p>
            </section>
          </div>
        </div>
      </main>

      <BottomNavigation />
    </div>
  )
}

