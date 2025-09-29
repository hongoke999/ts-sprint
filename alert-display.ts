class AlertSystem {
  private alertButton: HTMLButtonElement;
  private alertDisplay: HTMLParagraphElement;
  private isAlertActive: boolean = false;

  constructor(buttonId: string, displayId: string) {
    this.alertButton = document.getElementById(buttonId) as HTMLButtonElement;
    this.alertDisplay = document.getElementById(
      displayId
    ) as HTMLParagraphElement;

    this.initialize();
  }

  private initialize(): void {
    if (!this.alertButton || !this.alertDisplay) {
      throw new Error('Required DOM elements not found');
    }

    this.alertButton.addEventListener('click', (event: MouseEvent) => {
      this.toggleAlert();
    });
  }

  private toggleAlert(): void {
    this.isAlertActive = !this.isAlertActive;

    if (this.isAlertActive) {
      this.alertDisplay.textContent = 'Red Alert!';
      this.alertDisplay.style.color = 'red';
      this.alertDisplay.style.fontWeight = 'bold';
      this.alertButton.textContent = 'Deactivate Alert';
    } else {
      this.alertDisplay.textContent = '';
      this.alertDisplay.style.color = '';
      this.alertDisplay.style.fontWeight = '';
      this.alertButton.textContent = 'Activate Alert';
    }
  }
}

const alertSystem = new AlertSystem('alertButton', 'alertDisplay');
