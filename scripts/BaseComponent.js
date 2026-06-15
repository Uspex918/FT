class BaseComponent {
   constructor() {
      if (this.constructor === BaseComponent) {
         throw new Error('невозможно создать экземпляр абстрактного класса BaseComponent!')
      }
   }

   getProxyState(initialState) {
      return new Proxy(initialState, {
         get: (target, prop) => { return target[prop] },
         set: (target,prop, newValue) => {
            const oldValue = target[prop]

            target[prop] = newValue

            if (oldValue !== newValue) {
               this.updateUI()
            }

            return true
         },
      })
   }

   updateUI() {
      throw new Error('необходимо реализовать метод updateUI!')
   }
}

export default BaseComponent