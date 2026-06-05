import java.io.File;

public class DeleteFile {
    public static void main(String[] args) {
        try {
            File f = new File("maven-classes/module-info.class");
            if (f.exists()) {
                f.setWritable(true);
                if (f.delete()) {
                    System.out.println("DELETED SUCCESSFULLY");
                } else {
                    System.out.println("FAILED TO DELETE");
                }
            } else {
                System.out.println("FILE DOES NOT EXIST");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
