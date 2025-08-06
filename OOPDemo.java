// OOPDemo.java
// Demonstrates basic Object-Oriented Programming in Java

class Animal {
    private String name;

    public Animal(String name) {
        this.name = name;
    }

    public void speak() {
        System.out.println(name + " makes a sound.");
    }

    public String getName() {
        return name;
    }
}

class Dog extends Animal {
    public Dog(String name) {
        super(name);
    }

    @Override
    public void speak() {
        System.out.println(getName() + " barks.");
    }
}

public class OOPDemo {
    public static void main(String[] args) {
        Animal genericAnimal = new Animal("Some animal");
        Dog dog = new Dog("Rex");

        genericAnimal.speak();
        dog.speak();
    }
}
